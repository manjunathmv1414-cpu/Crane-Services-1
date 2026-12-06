import React from 'react';
import { usePageSEO } from '../lib/seo';
import { LiftingProcessSection } from '../components/home/LiftingProcessSection';
import { EngineeringStudioSection } from '../components/home/EngineeringStudioSection';
import { FinalConversionBanner } from '../components/FinalConversionBanner';

const CHECKLIST_ITEMS = [
  {
    number: '01',
    title: 'Load Specifications',
    detail:
      'Approximate weight, overall length/width/height, and manufacturer lifting points where available.',
  },
  {
    number: '02',
    title: 'Pick & Placement Geometry',
    detail:
      'Horizontal distance from crane position to load pickup and final resting elevation.',
  },
  {
    number: '03',
    title: 'Site Access & Ground Bearing',
    detail:
      'Entrance gate clearances, haul route slope, slab or soil stability, and underground utilities.',
  },
  {
    number: '04',
    title: 'Overhead Obstructions & Schedule',
    detail:
      'Power lines, roof trusses, surrounding structures, and preferred operating windows.',
  },
];

export function ProcessPage() {
  usePageSEO({
    title: 'Work Process | Lifting Plan From Brief to Execution — Kronvex',
    description:
      'Discover our structured four-stage crane rental process: Project Brief, Site and Requirement Review, Operational Coordination, and Lifting Support.',
  });

  return (
    <main>
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                WORK PROCESS · REQUIREMENT TO EXECUTION
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
              EVERY SUCCESSFUL OPERATION STARTS WITH A PLAN.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
              From your initial enquiry through site review and confirmed crane mobilisation, our
              structured workflow keeps scope, access, and scheduling clear for every party on site.
            </p>
          </div>
        </div>
      </section>

      <LiftingProcessSection />

      {/* Pre-Lift Brief Preparation Checklist */}
      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-12 border-b border-black pb-6">
            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#202E07]">
              PREPARING YOUR BRIEF
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-black sm:text-4xl">
              Four Inputs That Accelerate Lift Review.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {CHECKLIST_ITEMS.map((item) => (
              <div key={item.number} className="border-t-2 border-[#202E07] pt-5">
                <span className="bg-[#D6F1A7] px-2 py-0.5 font-mono text-xs font-semibold text-black">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EngineeringStudioSection />
      <FinalConversionBanner />
    </main>
  );
}
