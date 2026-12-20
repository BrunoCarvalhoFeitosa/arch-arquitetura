
"use client";

import { caseImages } from "@/lib/data";

const CaseSection = () => {
  return (
    <section
      id="case-section"
      className="relative w-full h-dvh overflow-hidden bg-black"
    >
      <div className="relative w-full h-full">
        {caseImages.map((item, i) => (
          <div
            key={i}
            className="case-panel absolute inset-0 w-full h-full"
          >
            <div className="case-image-wrapper absolute inset-[-30%] w-[140%] h-[145%]">
              <img
                src={item.image}
                alt={item.alt}
                className="case-image w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/35 pointer-events-none" />
            </div>
            <div className="absolute top-10 right-6 z-50 text-white text-4xl pointer-events-none">
              <span>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mx-2 opacity-50">
                /
              </span>
              <span className="opacity-50">
                {String(caseImages.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseSection;
