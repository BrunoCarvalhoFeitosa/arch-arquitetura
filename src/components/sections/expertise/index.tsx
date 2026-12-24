
"use client";

const ExpertiseSection = () => {
  return (
    <section
      id="expertise-section"
      className="relative mt-[-100dvh] py-20 md:py-32 px-5 md:px-10 lg:px-0 w-full min-h-screen bg-[#222] z-20"
    >
      <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16 lg:gap-0">
        <div className="flex flex-col flex-1">
          <div className="flex flex-col justify-center items-center">
            <h2 className="font-suisse text-3xl md:text-4xl 2xl:text-6xl tracking-tighter text-white">
              Design arrojado
            </h2>
            <p className="mb-8 text-sm 2xl:text-lg">
              Design exclusivo, elegante e de alta luxuosidade.
            </p>
          </div>
          <div className="relative transition-all duration-500 hover:scale-105 hover:saturate-[7.5] cursor-pointer">
            <img
              src="/images/home/expertise/image-expertise-01.jpg"
              className="w-full"
              alt="Imagem de um lavatório de alto luxo com um espelho redondo e LED em cor amarela quente"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
        <div className="flex flex-col flex-1 items-center">
          <div className="flex flex-col justify-center items-center">
            <h2 className="font-suisse text-3xl md:text-4xl 2xl:text-6xl tracking-tighter text-white">
              Espaço sob medida
            </h2>
            <p className="mb-8 text-sm 2xl:text-lg">
              Soluções para criar um espaço bem aproveitado.
            </p>
          </div>
          <div className="relative w-full lg:w-110 2xl:w-125 transition-all duration-500 hover:scale-105 hover:saturate-[7.5] cursor-pointer">
            <img
              src="/images/home/expertise/image-expertise-02.jpg"
              className="w-full object-cover"
              alt="Imagem de um comôdo feito sob medida com acabamento perfeito"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
