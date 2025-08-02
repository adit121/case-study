'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection5() {
  return (
    <section className="py-16 px-4 md:px-20 bg-[#f1f6fd]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Text Content */}
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-[#001C55] text-white text-xs font-medium px-3 py-1 rounded">
              Procurement
            </span>
            <span className="bg-[#001C55] text-white text-xs font-medium px-3 py-1 rounded">
              Spend Analysis, Supplier Scouting, BCC Sourcing
            </span>
          </div>

          {/* Title & Subtitle */}
          <p className="text-sm italic text-gray-600 mb-1">Category Strategy & Optimization</p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Category Management for AC Manufacturer (Europe)
          </h2>

          {/* Challenge */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Challenge</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>10+ suppliers per category → fragmented supply chain</li>
              <li>High cost, low efficiency, poor coordination</li>
            </ul>
          </div>

          {/* Methodology */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Methodology</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Spend analysis over 3 years</li>
              <li>Consolidated to 2–3 suppliers</li>
              <li>Leveraged nearshoring (Germany), low-cost (India, China)</li>
              <li>Developed performance metrics</li>
            </ul>
          </div>

          {/* Impact Box */}
          <div className="bg-[#e4edfb] rounded-md p-4 mb-4">
            <h3 className="font-semibold text-[#001C55] mb-2">Impact</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>18% cost reduction</li>
              <li>Reduced admin and lead times</li>
              <li>Streamlined, resilient supply chain</li>
            </ul>
          </div>

          {/* View Case Study Button */}
          <button className="mt-2 inline-block bg-[#001C55] text-white text-sm font-medium px-5 py-2 rounded hover:bg-[#003087] transition">
            View Case Study
          </button>
        </div>

        {/* Image */}
        <div className="w-full">
          <Image
            src="/CaseStudyCard5.jpg"
            alt="Category Management for AC Manufacturer (Europe)"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>
      </div>
    </section>
  );
}
