'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection4() {
  return (
    <section className="py-16 px-4 md:px-20 bg-[#ffffff]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div className="w-full">
          <Image
            src="/CaseStudyCard4.jpg"
            alt="Campaign Evaluation for Fintech Brand (IPL)"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>

        {/* Text Content */}
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-[#001C55] text-white text-xs font-medium px-3 py-1 rounded">
              Market Intelligence
            </span>
            <span className="bg-[#001C55] text-white text-xs font-medium px-3 py-1 rounded">
              Extended Research
            </span>
          </div>

          {/* Title & Subtitle */}
          <p className="text-sm italic text-gray-600 mb-1">Desk + Primary Research</p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Campaign Evaluation for Fintech Brand (IPL)
          </h2>

          {/* Goal */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Goal</h3>
            <p className="text-gray-700 text-sm">
              Evaluate IPL ad effectiveness: brand recall, impact, visibility.
            </p>
          </div>

          {/* Methodology */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Methodology</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Modular KPIs: ad recall, brand linkage, awareness</li>
              <li>Surveys mapped across IPL audiences</li>
              <li>Comparative benchmarking vs competitors</li>
            </ul>
          </div>

          {/* Impact Box */}
          <div className="bg-[#e4edfb] rounded-md p-4 mb-4">
            <h3 className="font-semibold text-[#001C55] mb-2">Impact</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Identified misattribution risks</li>
              <li>Adjusted communication strategy mid-campaign</li>
              <li>Provided actionable brand perception insights</li>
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
