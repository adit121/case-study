'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection9() {
  return (
    <section className="py-16 px-4 md:px-20 bg-[#f1f6fd]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Text Left */}
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-[#001C55] text-white text-xs font-medium px-3 py-1 rounded">
              Procurement
            </span>
          </div>

          {/* Subtitle & Heading */}
          <p className="text-sm italic text-gray-600 mb-1">Supplier Mgmt, Audits, QMS</p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Supplier Project Management – Petrorefinery (India)
          </h2>

          {/* Challenge */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Challenge</h3>
            <p className="text-sm text-gray-700">
              $100M+ project was 4 months behind schedule, risking 10% LD.
            </p>
          </div>

          {/* Approach */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Approach</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Root cause analysis</li>
              <li>Milestone-based supplier tracking</li>
              <li>Virtual + onsite GEMBA walkthroughs</li>
              <li>Real-time QA gates till dispatch</li>
            </ul>
          </div>

          {/* Impact Box */}
          <div className="bg-[#e4edfb] rounded-md p-4 mb-4">
            <h3 className="font-semibold text-[#001C55] mb-2">Impact</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Delivered project 0.5 month ahead of schedule</li>
              <li>Avoided penalties</li>
              <li>Strengthened execution discipline and team capabilities</li>
            </ul>
          </div>

          {/* CTA */}
          <button className="mt-2 inline-block bg-[#001C55] text-white text-sm font-medium px-5 py-2 rounded hover:bg-[#003087] transition">
            View Case Study
          </button>
        </div>

        {/* Image Right */}
        <div className="w-full">
          <Image
            src="/CaseStudyCard9.jpg"
            alt="Petrorefinery Project"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>
      </div>
    </section>
  );
}
