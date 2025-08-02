'use client';

import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const CaseStudySection3: React.FC = () => {
  return (
    <section className="bg-[#f1f6fd] py-16 px-4 md:px-20">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
        {/* Left Content */}
        <div className="lg:w-1/2 space-y-6">
          <div className="space-x-2">
            <span className="bg-[#0C1D3D] text-white text-xs font-semibold px-2 py-1 rounded">Market Intelligence</span>
            <span className="bg-[#0C1D3D] text-white text-xs font-semibold px-2 py-1 rounded">Extended Research</span>
          </div>
          <p className="italic text-sm text-[#0C1D3D]">Desk + Primary Research</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#0C1D3D] border-b-2 border-[#0C1D3D] pb-2">
            Operational Benchmarking for Upstream Oil & Gas
          </h2>

          {/* Goal */}
          <div>
            <h3 className="text-[#0C1D3D] font-semibold mb-1">Goal</h3>
            <p className="text-[#333] text-sm">
              Boost upstream efficiency, reduce costs, and integrate tech via benchmarking.
            </p>
          </div>

          {/* Methodology */}
          <div>
            <h3 className="text-[#0C1D3D] font-semibold mb-2">Methodology</h3>
            <ul className="space-y-2 text-sm text-[#333]">
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-[#0C1D3D] mt-1" />
                KPI alignment (drilling, reservoir, safety)
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-[#0C1D3D] mt-1" />
                Competitor benchmarking across tech, safety, ops
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-[#0C1D3D] mt-1" />
                Holistic cost analysis including energy and supply chain
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-[#0C1D3D] mt-1" />
                Strategic recommendations on optimization
              </li>
            </ul>
          </div>

          {/* Impact */}
          <div className="bg-[#e7f0fe] p-4 rounded-xl border-l-4 border-[#0C1D3D]">
            <h3 className="text-[#0C1D3D] font-semibold mb-2">Impact</h3>
            <ul className="space-y-2 text-sm text-[#333]">
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-[#0C1D3D] mt-1" />
                Improved drilling efficiency
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-[#0C1D3D] mt-1" />
                Adopted automation & real-time monitoring
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-[#0C1D3D] mt-1" />
                Integrated global best practices into operations
              </li>
            </ul>
          </div>

          {/* View Button */}
          <button className="mt-6 bg-[#0C1D3D] hover:bg-[#09184C] text-white px-6 py-2 rounded-full text-sm font-semibold transition">
            View Case Study
          </button>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 flex justify-center items-center">
          <img
            src="/CaseStudyCard3.jpg"
            alt="Floating Solar Project"
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>
      </div>
    </section>
  );
};

export default CaseStudySection3;
