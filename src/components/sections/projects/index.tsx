
"use client";

const ProjectsSection = () => {
  return (
    <section
      id="projects-section"
      className="relative h-dvh w-full overflow-hidden bg-[#1C1C1C] flex flex-col items-center justify-center"
    >
      <div className="flex items-center justify-center">
        <span
          id="projects-number"
          className="font-suisse text-[40vw] md:text-[25vw] leading-none font-bold text-white inline-block"
          style={{ transformOrigin: "center center" }}
        >
          893
        </span>
      </div>
      <div className="absolute bottom-16 left-0 w-full px-5">
        <h3
          id="projects-description"
          className="md:text-xl lg:text-xs tracking-tighter font-semibold uppercase text-center text-white"
        >
          Projetos arquitetônicos entregues
        </h3>
      </div>
    </section>
  );
};

export default ProjectsSection;
