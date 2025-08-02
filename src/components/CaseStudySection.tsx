'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection1() {
  return (
    <section className="py-16 px-4 md:px-20 bg-[#f1f6fd]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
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
          <p className="text-sm italic text-gray-600 mb-1">Desk Research + Benchmarking</p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Expansion into Asia-Pacific with Floating Solar Project
          </h2>

          {/* Background & Goal */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Background & Goal</h3>
            <p className="text-sm text-gray-700">
              The client, a leader in energy transition, operates one of the largest solar power plants in the Indian Ocean.
              With a vision to innovate renewable operations, they aimed to explore floating photovoltaic solar (FPV) in Asia-Pacific.
            </p>
          </div>

          {/* Project Goals */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Project Goals</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Understand FPV components and system design</li>
              <li>Analyze global trends and successful projects</li>
              <li>Conduct pricing, sensitivity & risk analysis</li>
              <li>Benchmark regional data and identify key markets</li>
            </ul>
          </div>

          {/* Impact Box */}
          <div className="bg-[#e4edfb] rounded-md p-4 mb-4">
            <h3 className="font-semibold text-[#001C55] mb-2">Impact</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>40MW floating solar project launched in Tamil Nadu</li>
              <li>Plans to expand to 80MW and enter Indonesia, Malaysia</li>
              <li>Automated integration to reduce manual intervention</li>
            </ul>
          </div>

          {/* CTA */}
          <button className="mt-2 inline-block bg-[#001C55] text-white text-sm font-medium px-5 py-2 rounded hover:bg-[#003087] transition">
            View Case Study
          </button>
        </div>

        {/* Image */}
        <div className="w-full">
          <Image
            src="/CaseStudyCard1.jpg"
            alt="Floating Solar Project"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>
      </div>
    </section>
  );
}
