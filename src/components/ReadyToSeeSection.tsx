import React from "react";

const ReadyToSeeSection = () => (
  <section className="w-full bg-[#F0F6FF] relative py-20 overflow-hidden">
    {/* Slanted background effect */}
    <div
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      aria-hidden="true"
      style={{
        zIndex: 0,
        clipPath: "polygon(0 2vw, 100% 0, 100% 100%, 0 100%)",
        background: "#F0F6FF",
      }}
    />
    <div className="relative z-10 flex flex-col items-center justify-center text-center">
      <h2 className="font-inter text-3xl md:text-4xl font-medium text-[#111827] mb-4">
        Ready to see what we can achieve together?
      </h2>
      <p className="font-inter text-lg text-[#232d3f] mb-8 max-w-xl">
         Let's explore how UnivDatos can create measurable outcomes for your business.
      </p>
      <button
        className="bg-[#09184C] text-white font-medium rounded-md px-8 py-3 flex items-center gap-2 shadow-sm hover:bg-[#ffffff] hover:text-[#09184C] transition-colors"
      >
        Start a Project
        <svg width="18" height="18" fill="none" viewBox="0 0 18 18" className="ml-2">
          <path d="M7 13l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  </section>
);

export default ReadyToSeeSection;