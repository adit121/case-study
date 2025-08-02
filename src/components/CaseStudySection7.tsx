'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection7() {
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
              Supplier Mgmt, Audits, QMS
            </span>
          </div>

          {/* Title & Subtitle */}
          <p className="text-sm italic text-gray-600 mb-1">Supplier Quality Improvement for OEM (India)</p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Reducing Rejections & Improving Supplier Performance
          </h2>

          {/* Challenge */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Challenge</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Rejection rates of 10–12% for sheet metal suspension components</li>
            </ul>
          </div>

          {/* Methodology */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Methodology</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Joint supplier audits</li>
              <li>Tool redesign + SPC</li>
              <li>Poka-yoke implementation</li>
              <li>Re-PPAP process</li>
            </ul>
          </div>

          {/* Impact Box */}
          <div className="bg-[#e4edfb] rounded-md p-4 mb-4">
            <h3 className="font-semibold text-[#001C55] mb-2">Impact</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Rejections reduced to &lt;100 PPM, maintained 0 PPM for 3 years</li>
              <li>Eliminated quality-related delays</li>
              <li>Reduced rework and supplier cost</li>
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
            src="/CaseStudyCard7.jpg"
            alt="Supplier Quality Improvement for OEM (India)"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>
      </div>
    </section>
  );
}
