"use client";

import { useEffect, useRef, useState } from "react";
import ContactForm from "../contact-form";

const Footer = () => {
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);
  const contactButtonRef = useRef<HTMLButtonElement>(null);
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  
  const handleOpenContact = () => {
    const button = contactButtonRef.current;
    if (!button) return;
    
    const rect = button.getBoundingClientRect();
    
    setOrigin({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    
    setContactOpen(true);
  };
  
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative md:pt-40 w-full bg-[#1C1C1C] overflow-hidden">
      <div className="absolute top-0 left-0 w-full">
        <img
          src="/images/common/footer/image-footer.png"
          className="w-full object-cover brightness-70"
          />
      </div>
      <div className="mx-auto lg:container py-24 2xl:py-52 px-12 md:px-10 xl:px-24">
        <div className="mb-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="flex md:hidden lg:flex flex-col items-center md:items-start md:col-span-0 lg:col-span-3">
            <h4 className="font-suisse text-lg text-wwhite">
              Localização
            </h4>
            <span className="text-base lg:text-xs text-zinc-400 font-medium tracking-tight">
              São Paulo, Brasil
            </span>
            <span className="text-xs tracking-tight font-medium text-zinc-500">
              {currentYear}
            </span>
          </div>
          <div className="md:col-span-2 lg:col-span-2">
            <ul className="flex flex-col items-center md:items-start gap-3">
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Sobre
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Serviços
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Portfólio
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Blog
              </li>
            </ul>
          </div>
          <div className="md:col-span-3 lg:col-span-2">
            <ul className="flex flex-col items-center md:items-start gap-3">
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Ajuda
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Guias
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Termos
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Privacidade
              </li>
            </ul>
          </div>
          <div className="md:col-span-3 lg:col-span-2">
            <ul className="flex flex-col items-center md:items-start gap-3">
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Instagram
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                Facebook
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                LinkedIn
              </li>
              <li className="w-fit text-base lg:text-xs font-medium text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer">
                WhatsApp
              </li>
            </ul>
          </div>
          <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center md:items-end">
            <div className="mb-6 flex flex-col gap-1 text-right font-space-grotesk">
              <h3 className="text-2xl font-medium tracking-tighter leading-none text-zinc-300">
                Entre em contato
              </h3>
              <h3 className="text-4xl font-medium tracking-tighter leading-none text-zinc-600">
                com a Arch
              </h3>
            </div>
            <div>
              <button
                ref={contactButtonRef}
                type="button"
                onClick={handleOpenContact}
                data-cursor-text="Clique para abrir o formulário de contato"
                aria-label="Abrir formulário de contato"
                className="size-12 flex justify-center items-center rounded-full border transition-all duration-500 hover:rotate-45 text-black border-zinc-200 hover:bg-[#665C48] hover:text-white cursor-pointer"
              >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-up-right text-white"
                    aria-hidden="true"
                  >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="relative flex flex-col items-center w-full">
          <h6 className="absolute -top-6 md:-top-2 xl:top-0 right-10 md:right-20 xl:right-28 font-suisse text-2xl font-bold text-white text-right">
          Arch
          </h6>
          <h6 className="font-suisse text-[13vw] md:text-[14vw] lg:text-nowrap font-bold leading-none tracking-tigh lg:text-center text-white select-none">
            Arquitetura
          </h6>
        </div>
      </div>
      <div className="relative w-full">
        <img
          src="/images/home/case/image-case-01.jpg"
          alt="Imagem de uma das casas que modelamos, construímos e entregamos"
          className="w-full object-cover saturate-300"
        />
      </div>
      <div className="w-full flex">
        <div className="flex-2 h-12 bg-zinc-500" />
        <div className="flex-2 h-16 bg-zinc-600" />
        <div className="flex-2 h-20 bg-zinc-700" />
        <div className="flex-2 h-24 bg-zinc-800" />
        <div className="flex-2 h-32 bg-zinc-950" />
      </div>
      {contactOpen && origin && (
        <ContactForm
          origin={origin}
          onClose={() => setContactOpen(false)}
        />
      )}
    </footer>
  );
};

export default Footer;
