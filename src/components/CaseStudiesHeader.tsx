"use client";
import React, { useState } from "react";

const TABS = [
  { label: "All", value: "all" },
  { label: "Procurement", value: "procurement" },
  { label: "Market Intelligence", value: "market-intelligence" },
  { label: "Research", value: "research" },
  { label: "Strategy", value: "strategy" },
];

interface Props {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

const CaseStudiesHeader: React.FC<Props> = ({ onTabChange, activeTab: activeTabProp }) => {
  const [activeTab, setActiveTab] = useState<string>(activeTabProp || "all");

  const handleTabClick = (value: string) => {
    setActiveTab(value);
    onTabChange?.(value);
  };

  return (
    <section className="w-full bg-[#F0F6FF] min-h-[220px] pt-8 pl-12 pb-0 box-border">
      <div className="flex items-end">
        <span className="font-bold text-[64px] leading-none tracking-[-0.06em] text-[#111827] font-inter">
          Case <span className="text-[#09184C]">Studies</span>
        </span>
      </div>
      <p className="font-inter text-[22px] text-[#232d3f] mt-4 ml-0 max-w-3xl">
        Explore how UnivDatos delivers measurable outcomes through data-driven strategy,
        smart procurement, and deep industry research.
      </p>
      <div className="flex gap-8 mt-8 border-b-2 border-[#dce3f2] w-auto">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            className={`relative font-inter text-[18px] px-0 pb-3 bg-transparent border-none outline-none cursor-pointer text-[#232d3f] transition-colors duration-150
              ${activeTab === tab.value ? "text-[#09184C] font-medium" : ""}
              hover:text-[#09184C]
            `}
            onClick={() => handleTabClick(tab.value)}
            type="button"
            aria-selected={activeTab === tab.value}
            tabIndex={0}
          >
            {tab.label}
            {activeTab === tab.value && (
              <span className="absolute left-0 right-0 -bottom-[2px] h-[3px] rounded-t bg-[#09184C]" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default CaseStudiesHeader;