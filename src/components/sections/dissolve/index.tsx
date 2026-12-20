
"use client";

const DissolveSection = () => {
  const pixels = Array.from({ length: 144 });

  return (
    <section
      id="dissolve-section"
      className="relative w-full h-[300vh] bg-[#191919]"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-6">
          {pixels.map((_, i) => (
            <div
              key={i}
              className={`dissolve-pixel ${ i % 3 === 0 ? "bg-[#111]" : i % 2 === 0 ? "bg-[#333]" : "bg-[#444]"}`}
              style={{
                opacity: 0,
                scale: 0,
                willChange: "transform, opacity"
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DissolveSection;
