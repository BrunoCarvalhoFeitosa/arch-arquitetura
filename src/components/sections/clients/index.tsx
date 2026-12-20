"use client";

const ClientsSection = () => {
  return (
    <section id="clients" className="pt-16 pb-24 px-5 w-full bg-[#141414]">
      <div className="mx-auto lg:max-w-6xl">
        <div className="py-22 flex flex-col gap-3">
          <h4 className="font-suisse text-3xl text-center text-white">
            Opiniões dos nossos clientes
          </h4>
          <p className="max-w-sm mx-auto text-sm text-center text-white">
            Ouça em primeira mão como nossas soluções impulsionaram o sucesso online de usuários como você.
          </p>
        </div>
        <div className="mt-14">
          <div className="flex justify-center items-center gap-4 md:gap-12 border-y border-zinc-700">
            <div className="relative flex justify-center w-50 h-50 border-x border-zinc-700">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[250%] h-[140%] bg-[radial-gradient(ellipse_at_center,rgba(102,92,72,0.50)_0%,rgba(0,0,0,0)_100%)] blur-3xl pointer-events-none animate-pulse [animation-duration:2s] z-0" />
              <div className="absolute top-2/4 -translate-y-2/4 left-0 w-px h-[180%] bg-zinc-700" />
              <div className="absolute top-2/4 -translate-y-2/4 right-0 w-px h-[180%] bg-zinc-700" />
              <div className="group relative flex justify-center items-center">
                <div className="absolute bottom-4 -left-4 z-10">
                  <div className="flex justify-center items-center size-16 border border-white rounded-full">
                    <button
                      type="button"
                      className="flex justify-center items-center size-12 bg-white group-hover:bg-[#665C48] rounded-full transition-colors duration-300 cursor-pointer"
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 384 512"
                        className="text-lg text-black group-hover:text-white transition-colors duration-300"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div>
                  <audio preload="auto">
                    <source src="/audio/testimonial.mp3" type="audio/mp3" />
                  </audio>
                </div>
                <div className="overflow-hidden w-[220px] h-[220px]  rounded-3xl">
                  <img
                    alt="Avatar" loading="lazy" width="217" height="217"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 saturate-200"
                    src="/images/home/clients/image-testimonial.jpg"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col max-w-50 md:max-w-xs">
              <q className="text-sm md:text-base italic">
                Entregaram exatamente o que eu esperava, cada metro quadrado da planta foi seguido a risca e estou muito contente com a minha casa.
              </q>
              <p className="mt-4 text-sm md:text-base font-semibold">
                Bruno Carvalho
              </p>
              <p className="text-xs md:text-sm text-neutral-400">
                Desenvolvedor Front-end @Quantum
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
