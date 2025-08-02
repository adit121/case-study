'use client';

import React from 'react';
import Image from 'next/image';

export default function CaseStudySection8() {
  return (
    <section className="py-16 px-4 md:px-20 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Image on the Left */}
        <div className="w-full">
          <Image
            src="/CaseStudyCard8.jpg"
            alt="Petrorefinery Supplier Project Management"
            width={600}
            height={500}
            className="rounded-lg object-cover w-full aspect-[5/4] shadow"
          />
        </div>

        {/* Text Content on the Right */}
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
          <p className="text-sm italic text-gray-600 mb-1">
            Supplier Project Management – Petrorefinery (India)
          </p>
          <h2 className="text-2xl font-semibold text-[#001C55] border-b-2 border-[#001C55] pb-1 mb-5">
            Accelerated Delivery for High-Value Infrastructure Project
          </h2>

          {/* Challenge */}
          <div className="mb-4">
            <h3 className="font-semibold text-[#001C55] mb-1">Challenge</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>$100M+ project was 4 months behind schedule, risking 10% LD.</li>
            </ul>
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

          {/* View Case Study Button */}
          <button className="mt-2 inline-block bg-[#001C55] text-white text-sm font-medium px-5 py-2 rounded hover:bg-[#003087] transition">
            View Case Study
          </button>
        </div>
      </div>
    </section>
  );
}
