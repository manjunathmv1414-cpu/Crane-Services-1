import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { SERVICES, ServiceItem } from '../../data/services';
import { Link } from '../../lib/router';
import { EngineeringPhoto } from '../EngineeringPhoto';

function CraneControlSchematic({ service }: { service: ServiceItem }) {
  // Compute crane boom tip coordinates based on service.schematic.boomAngle
  const pivotX = 112;
  const pivotY = 236;
  const boomLength = 175;
  const rad = (service.schematic.boomAngle * Math.PI) / 180;
  const tipX = pivotX + Math.cos(rad) * boomLength;
  const tipY = pivotY - Math.sin(rad) * boomLength;
  const hookY = tipY + service.schematic.hookDepth + 44;

  const leftNodes = [52, 118, 184, 250];
  const rightNodes = [52, 118, 184, 250];
  const activeIdx = SERVICES.findIndex((s) => s.id === service.id);

  return (
    <div className="bg-eng-grid-dark relative flex h-full min-h-[340px] flex-col justify-between border border-[#404040] bg-black p-5 text-white">
      <div className="flex items-center justify-between border-b border-[#404040] pb-3">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#D6F1A7]">
          LOAD-PATH SCHEMATIC · {service.number}
        </span>
        <span className="font-mono text-[11px] text-[#A6A9A1]">
          {service.schematic.datumLabel}
        </span>
      </div>

      <svg
        viewBox="0 0 360 300"
        className="my-2 h-[260px] w-full"
        role="img"
        aria-label={`Interactive crane engineering schematic for ${service.title}`}
      >
        {/* Connecting technical traces from Left Rail (01-04) and Right Rail (05-08) */}
        {leftNodes.map((y, idx) => {
          const isActive = activeIdx === idx;
          return (
            <g key={`left-${idx}`}>
              <path
                d={`M 0 ${y} L 48 ${y} L ${pivotX} ${pivotY}`}
                fill="none"
                stroke={isActive ? '#D6F1A7' : '#404040'}
                strokeWidth={isActive ? '1.8' : '0.8'}
                strokeDasharray={isActive ? 'none' : '3 4'}
                className="transition-all duration-300"
              />
              <circle
                cx="4"
                cy={y}
                r={isActive ? '4' : '2.2'}
                fill={isActive ? '#D6F1A7' : '#404040'}
              />
            </g>
          );
        })}

        {rightNodes.map((y, idx) => {
          const serviceIndex = idx + 4;
          const isActive = activeIdx === serviceIndex;
          return (
            <g key={`right-${idx}`}>
              <path
                d={`M 360 ${y} L 312 ${y} L ${tipX} ${tipY}`}
                fill="none"
                stroke={isActive ? '#D6F1A7' : '#404040'}
                strokeWidth={isActive ? '1.8' : '0.8'}
                strokeDasharray={isActive ? 'none' : '3 4'}
                className="transition-all duration-300"
              />
              <circle
                cx="356"
                cy={y}
                r={isActive ? '4' : '2.2'}
                fill={isActive ? '#D6F1A7' : '#404040'}
              />
            </g>
          );
        })}

        {/* Ground datum baseline */}
        <line x1="32" y1="268" x2="328" y2="268" stroke="#404040" strokeWidth="1.2" />

        {/* Deep-olive elevation arc */}
        <path
          d={`M ${pivotX + 56} ${pivotY} A 56 56 0 0 0 ${pivotX + Math.cos(rad) * 56} ${pivotY - Math.sin(rad) * 56}`}
          fill="none"
          stroke="#D6F1A7"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Crane chassis & outriggers */}
        <rect x="64" y="246" width="96" height="14" fill="#191919" stroke="#FFFFFF" strokeWidth="1.4" />
        <rect x="86" y="228" width="44" height="18" fill="#202E07" stroke="#D6F1A7" strokeWidth="1.2" />
        <line x1="56" y1="260" x2="64" y2="253" stroke="#D6F1A7" strokeWidth="1.5" />
        <line x1="160" y1="253" x2="168" y2="260" stroke="#D6F1A7" strokeWidth="1.5" />
        <line x1="50" y1="268" x2="64" y2="268" stroke="#D6F1A7" strokeWidth="2.5" />
        <line x1="160" y1="268" x2="174" y2="268" stroke="#D6F1A7" strokeWidth="2.5" />
        <circle cx="84" cy="263" r="5" fill="#000000" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="112" cy="263" r="5" fill="#000000" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="140" cy="263" r="5" fill="#000000" stroke="#FFFFFF" strokeWidth="1.2" />

        {/* Dynamic Crane Boom */}
        <g className="transition-all duration-500 ease-out">
          <line
            x1={pivotX}
            y1={pivotY}
            x2={tipX}
            y2={tipY}
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="square"
          />
          <line
            x1={pivotX}
            y1={pivotY}
            x2={tipX}
            y2={tipY}
            stroke="#D6F1A7"
            strokeWidth="1.4"
            strokeDasharray="10 6"
          />
          {/* Hydraulic luffing cylinder */}
          <line
            x1={pivotX + 18}
            y1={pivotY + 6}
            x2={pivotX + Math.cos(rad) * 70}
            y2={pivotY - Math.sin(rad) * 70}
            stroke="#D6F1A7"
            strokeWidth="2.2"
          />
          {/* Boom head sheave */}
          <circle cx={tipX} cy={tipY} r="6" fill="#202E07" stroke="#D6F1A7" strokeWidth="1.6" />

          {/* Hoist Wire Rope & Plumb Line */}
          <line
            x1={tipX}
            y1={tipY + 6}
            x2={tipX}
            y2={hookY}
            stroke="#D6F1A7"
            strokeWidth="1.6"
          />
          {/* Hook Block */}
          <rect
            x={tipX - 8}
            y={hookY}
            width="16"
            height="10"
            fill="#202E07"
            stroke="#D6F1A7"
            strokeWidth="1.4"
          />
          {/* Rigging slings to load */}
          <line x1={tipX} y1={hookY + 10} x2={tipX - 18} y2={hookY + 26} stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1={tipX} y1={hookY + 10} x2={tipX + 18} y2={hookY + 26} stroke="#FFFFFF" strokeWidth="1.2" />

          {/* Geometric Load Silhouette */}
          <rect
            x={tipX - 24}
            y={hookY + 26}
            width="48"
            height="18"
            fill="#D6F1A7"
            fillOpacity="0.16"
            stroke="#D6F1A7"
            strokeWidth="1.5"
          />
          <line
            x1={tipX - 24}
            y1={hookY + 35}
            x2={tipX + 24}
            y2={hookY + 35}
            stroke="#D6F1A7"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
        </g>

        {/* Precision datum target below load */}
        <line
          x1={tipX}
          y1={hookY + 46}
          x2={tipX}
          y2={268}
          stroke="#D6F1A7"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        <circle cx={tipX} cy="268" r="3.5" fill="#D6F1A7" />
      </svg>

      <div className="flex items-center justify-between border-t border-[#404040] pt-3 font-mono text-[11px] text-[#A6A9A1]">
        <span>ACTIVE SERVICE CHANNEL: {service.number} / 08</span>
        <span className="text-[#D6F1A7]">ELEVATION MODE ACTIVE</span>
      </div>
    </div>
  );
}

export function ServiceNavigatorSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === selectedId) || SERVICES[0];
  const leftServices = SERVICES.slice(0, 4);
  const rightServices = SERVICES.slice(4, 8);

  return (
    <section
      id="service-navigator"
      aria-labelledby="service-navigator-heading"
      className="bg-[#F8F9F6] py-20 text-black border-y border-[#E9EBE5] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#202E07]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#202E07]">
                04 · INTERACTIVE SERVICE NAVIGATOR
              </span>
            </div>
            <h2
              id="service-navigator-heading"
              className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.025em] text-black sm:text-5xl"
            >
              ENGINEERING CONTROL PANEL. EIGHT CORE CAPABILITIES.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#404040]">
              Select any lifting discipline below to inspect its operational load-path schematic,
              typical industrial application, and dedicated service brief.
            </p>
          </div>
        </div>

        {/* DESKTOP ENGINEERING CONTROL PANEL (lg+) */}
        <div className="hidden lg:block">
          {/* Top 3-Column Interactive Schematic Control Deck */}
          <div className="grid grid-cols-12 gap-0 border border-black bg-white">
            {/* Left Selector Rail: Services 01–04 */}
            <div className="col-span-4 flex flex-col divide-y divide-[#E9EBE5] border-r border-black">
              {leftServices.map((service) => {
                const active = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    aria-pressed={active}
                    className={`group flex flex-1 items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-150 ${
                      active
                        ? 'bg-[#D6F1A7] text-black'
                        : 'bg-white text-black hover:bg-[#EDF3E4]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center font-mono text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? 'bg-[#202E07] text-[#D6F1A7]'
                            : 'bg-[#F8F9F6] text-[#404040] border border-[#E9EBE5] group-hover:border-[#202E07]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <span className="block font-display text-[15px] font-bold leading-snug">
                          {service.title}
                        </span>
                        <span className="mt-1 block font-mono text-[10px] tracking-wider text-[#404040]">
                          {active ? 'SELECTED CHANNEL' : 'SELECT TO INSPECT'}
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-px w-6 shrink-0 transition-all ${
                        active ? 'bg-[#202E07] w-9' : 'bg-[#A6A9A1]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Centre Live Crane Engineering Schematic */}
            <div className="col-span-4 bg-black p-4">
              <CraneControlSchematic service={activeService} />
            </div>

            {/* Right Selector Rail: Services 05–08 */}
            <div className="col-span-4 flex flex-col divide-y divide-[#E9EBE5] border-l border-black">
              {rightServices.map((service) => {
                const active = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    aria-pressed={active}
                    className={`group flex flex-1 items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-150 ${
                      active
                        ? 'bg-[#D6F1A7] text-black'
                        : 'bg-white text-black hover:bg-[#EDF3E4]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-px w-6 shrink-0 transition-all ${
                        active ? 'bg-[#202E07] w-9' : 'bg-[#A6A9A1]'
                      }`}
                    />
                    <div className="flex flex-1 items-start gap-4">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center font-mono text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? 'bg-[#202E07] text-[#D6F1A7]'
                            : 'bg-[#F8F9F6] text-[#404040] border border-[#E9EBE5] group-hover:border-[#202E07]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <span className="block font-display text-[15px] font-bold leading-snug">
                          {service.title}
                        </span>
                        <span className="mt-1 block font-mono text-[10px] tracking-wider text-[#404040]">
                          {active ? 'SELECTED CHANNEL' : 'SELECT TO INSPECT'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Active Service Dossier Output Deck */}
          <div className="grid grid-cols-12 border-x border-b border-black bg-white">
            <div className="col-span-5 border-r border-black">
              <EngineeringPhoto
                src={activeService.image}
                alt={activeService.imageAlt}
                imgClassName={activeService.imagePosition}
                indexNumber={`SERVICE ${activeService.number}`}
                datumCode={activeService.schematic.datumLabel}
                overlayStyle="vector"
                className="h-full min-h-[320px] w-full"
              />
            </div>
            <div className="col-span-7 flex flex-col justify-between p-10">
              <div>
                <div className="flex items-center justify-between border-b border-[#E9EBE5] pb-4">
                  <span className="inline-flex items-center gap-2 bg-[#202E07] px-3 py-1 font-mono text-xs text-[#D6F1A7]">
                    <span>SERVICE {activeService.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>ACTIVE SPECIFICATION</span>
                  </span>
                  <span className="font-mono text-xs text-[#404040]">
                    CRANE RENTAL &amp; LIFTING SUPPORT
                  </span>
                </div>

                <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-black">
                  {activeService.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#404040]">
                  {activeService.shortExplanation}
                </p>

                <div className="mt-6 border-t border-[#E9EBE5] pt-5">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#202E07]">
                    TYPICAL APPLICATION
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-black">
                    {activeService.typicalApplication}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E9EBE5] pt-6">
                <Link
                  to={`/quote?service=${encodeURIComponent(activeService.enquiryLabel)}`}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#202E07] hover:text-[#D6F1A7]"
                >
                  <span>Enquire About This Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/services/${activeService.slug}`}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-black px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
                >
                  <span>Open Dedicated Service Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE TRANSFORM: Vertical Numbered Selector with Expandable Service Details (< lg) */}
        <div className="space-y-2 lg:hidden">
          {SERVICES.map((service) => {
            const expanded = service.id === activeService.id;
            return (
              <div
                key={service.id}
                className={`border transition-colors ${
                  expanded ? 'border-black bg-white' : 'border-[#E9EBE5] bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  aria-expanded={expanded}
                  className={`flex min-h-[60px] w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors ${
                    expanded ? 'bg-[#D6F1A7] text-black' : 'bg-white text-black'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center font-mono text-xs font-semibold tabular-nums ${
                        expanded
                          ? 'bg-[#202E07] text-[#D6F1A7]'
                          : 'bg-[#F8F9F6] text-[#404040] border border-[#E9EBE5]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="font-display text-base font-bold leading-snug">
                      {service.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-[#202E07]' : 'text-[#404040]'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {expanded && (
                  <div className="border-t border-black p-4">
                    <EngineeringPhoto
                      src={service.image}
                      alt={service.imageAlt}
                      indexNumber={service.number}
                      datumCode={service.schematic.datumLabel}
                      overlayStyle="minimal"
                      className="aspect-[16/10] w-full"
                    />
                    <p className="mt-4 text-sm leading-relaxed text-[#404040]">
                      {service.shortExplanation}
                    </p>
                    <div className="mt-4 border-t border-[#E9EBE5] pt-3">
                      <span className="font-mono text-[11px] font-semibold text-[#202E07]">
                        TYPICAL APPLICATION
                      </span>
                      <p className="mt-1 text-sm text-black">{service.typicalApplication}</p>
                    </div>
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                      <Link
                        to={`/quote?service=${encodeURIComponent(service.enquiryLabel)}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#D6F1A7] px-4 py-2.5 text-xs font-semibold text-black"
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-black px-4 py-2.5 text-xs font-semibold text-black"
                      >
                        <span>Service Details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
