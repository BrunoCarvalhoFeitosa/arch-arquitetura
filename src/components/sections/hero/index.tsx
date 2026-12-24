
"use client";

const HeroSection = () => {
  return (
    <section
      id="hero-section"
      className="relative w-full h-dvh flex flex-col items-center overflow-hidden bg-[#444] z-0"
    >
      <div className="mx-auto container overflow-hidden">
        <div className="flex flex-col absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 z-200">
          <h1
            id="hero-title"
            className="relative right-3 md:right-10 font-suisse text-2xl font-bold text-white text-right"
          >
            Arch
          </h1>
          <h2
            id="hero-subtitle"
            className="font-suisse text-[15vw] leading-[10vw] md:text-[16vw] md:leading-[10vw] font-bold text-white"
          >
            Arquitetura
          </h2>
        </div>
        <div className="flex items-center">
          <img
            src="/images/home/hero/image-hero-06.jpg"
            alt="Imagem de um espelho de banheiro de alto luxo"
            id="image-hero-01"
            className="hero-image absolute w-50 md:w-[30%] lg:w-[22%] right-[7%] md:right-[14%] lg:right-[24%] bottom-[10%] md:bottom-[35%] lg:bottom-[15%] z-99"
          />
          <img
            src="/images/home/hero/image-hero-01.jpg"
            alt="Imagem de detalhamento de uma sala feito com gesso 3D"
            id="image-hero-02"
            className="hero-image absolute w-40 md:w-[28%] lg:w-[23%] left-3 md:left-[21%] lg:left-[21%] bottom-[38%] md:bottom-[44%] lg:bottom-[29%] z-4"
          />
          <img
            src="/images/home/hero/image-hero-02.jpg"
            alt="Imagem de 2 espelhos com formato redondo de alto luxo"
            id="image-hero-03"
            className="hero-image absolute w-30 md:w-[22%] lg:w-[15%] top-[19%] md:top-[18%] lg:top-[8%] left-[14%] md:left-[38%] lg:left-[33%] z-5"
          />
          <img
            src="/images/home/hero/image-hero-05.jpg"
            alt="Imagem de uma sanca com LED em cor amarela quente"
            id="image-hero-04"
            className="hero-image absolute w-40 md:w-[23%] top-[33%] md:top-[30%] lg:top-[14%] md:left-[59%] lg:left-[50%] z-3"
          />
          <img
            src="/images/home/hero/image-hero-04.jpg"
            alt="Imagem de um quadro abstrato de sala"
            id="image-hero-05"
            className="hero-image absolute w-40 md:w-[34%] lg:w-[25%] left-[42%] md:left-[40%] lg:left-[42%] bottom-[30%] md:bottom-[30%] lg:bottom-[10%] z-4"
          />
          <img
            src="/images/home/hero/image-hero-07.jpg"
            alt="Imagem de acabamento feito em gesso e tinta acrílica"
            id="image-hero-06"
            className="hero-image absolute w-50 md:w-[30%] lg:w-[17%] top-[55%] md:top-[34%] lg:top-[34%] md:right-[17%] lg:right-[28%] z-2"
          />
          <img
            src="/images/home/hero/image-hero-03.jpg"
            alt="Imagem de uma cortina de alto luxo"
            id="image-hero-07"
            className="hero-image absolute w-42 md:w-[24%] lg:w-[17%] right-2 md:left-[30%] lg:left-[40%] bottom-[35%] md:bottom-[42%] lg:bottom-[20%] z-1"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
