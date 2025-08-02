'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection2() {
  return (
    <section className="py-16 px-4 md:px-20 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Image Left */}
        <div className="w-full">
          <Image
            src="/CaseStudyCard2.jpg"
            alt="Software Dev Team"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>

        {/* Text Right */}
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

          {/* Subtitle & Heading */}
          <p className="text-sm italic text-gray-600 mb-1">Desk Research + Primary Research</p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Strategic Partner Identification for a Software Development Firm
          </h2>

          {/* Background */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Background & Goal</h3>
            <p className="text-sm text-gray-700">
              A mid-sized software firm wanted to enter new ICT sub-verticals but was challenged by a
              decreasing gross profit margin and market saturation.
            </p>
          </div>

          {/* Methodology */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Methodology & Steps</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Step I: Identified 290 relevant B2B firms from 800+ scanned</li>
              <li>Step II: Shortlisted 32 using revenue and growth filters</li>
              <li>Step III: Narrowed to 13 markets for strategic partnership</li>
              <li>Used quantitative and qualitative filtering aligned with megatrends like AI, big data, etc.</li>
            </ul>
          </div>

          {/* Impact Box */}
          <div className="bg-[#e4edfb] rounded-md p-4 mb-4">
            <h3 className="font-semibold text-[#001C55] mb-2">Impact</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Expected $20M+ growth</li>
              <li>Projected margin increased from 21.68% (2021) to 30.01% (2024)</li>
            </ul>
          </div>

          {/* CTA */}
          <button className="mt-2 inline-block bg-[#001C55] text-white text-sm font-medium px-5 py-2 rounded hover:bg-[#003087] transition">
            View Case Study
          </button>
        </div>
      </div>
    </section>
  );
}
