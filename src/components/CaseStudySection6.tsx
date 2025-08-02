'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection6() {
  return (
    <section className="py-16 px-4 md:px-20 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Image on the left */}
        <div className="w-full order-1 md:order-none">
          <Image
            src="/CaseStudyCard6.jpg"
            alt="Cost Reduction for Brake System Components – Auto OEM"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>

        {/* Text Content on the right */}
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-[#001C55] text-white text-xs font-medium px-3 py-1 rounded">
              Procurement
            </span>
            <span className="bg-[#001C55] text-white text-xs font-medium px-3 py-1 rounded">
              Cost Engineering, Price Benchmarking
            </span>
          </div>

          {/* Title & Subtitle */}
          <p className="text-sm italic text-gray-600 mb-1">Strategic Sourcing & Localization</p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Cost Reduction for Brake System Components – Auto OEM
          </h2>

          {/* Challenge */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Challenge</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Global OEM wanted to localize imports of brake system parts in India</li>
              <li>High costs, supplier dependency</li>
            </ul>
          </div>

          {/* Methodology */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Methodology</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Part-wise teardown and cost estimation</li>
              <li>Target costing and supplier identification</li>
              <li>Reverse auctions and negotiations</li>
            </ul>
          </div>

          {/* Impact Box */}
          <div className="bg-[#e4edfb] rounded-md p-4 mb-4">
            <h3 className="font-semibold text-[#001C55] mb-2">Impact</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>38% cost reduction achieved</li>
              <li>Final price below internal benchmarks</li>
              <li>Successful supplier transition in India</li>
            </ul>
          </div>

          {/* View Case Study Button */}
          <button className="mt-2 inline-block bg-[#001C55] text-white text-sm font-medium px-5 py-2 rounded hover:bg-[#003087] transition">
            View Case Study
          </button>
        </div>
      </div>
    </section>
  );
}
