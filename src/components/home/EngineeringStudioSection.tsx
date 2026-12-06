import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../../lib/router';

interface HotspotItem {
  id: string;
  number: string;
  label: string;
  role: string;
  explanation: string;
  planningNote: string;
  x: number;
  y: number;
}

const HOTSPOTS: HotspotItem[] = [
  {
    id: 'boom',
    number: '01',
    label: 'Crane Boom',
    role: 'Reach, Elevation & Clearance Envelope',
    explanation:
      'The primary structural arm governing vertical lift height and horizontal outreach over site obstacles. Boom configuration is matched to site geometry and required working radius.',
    planningNote:
      'Reviewed against building parapets, overhead lines, and roof trusses prior to dispatch.',
    x: 375,
    y: 162,
  },
  {
    id: 'hook',
    number: '02',
    label: 'Lifting Hook',
    role: 'Hoist Block & Rigging Interface',
    explanation:
      'The pulley sheave block and forged hook assembly transferring hoisting line tension to slings, shackles, or spreader beams.',
    planningNote:
      'Rigging geometry and headroom between hook block and load top are verified before lifting.',
    x: 560,
    y: 175,
  },
  {
    id: 'load',
    number: '03',
    label: 'Load Positioning',
    role: 'Centre of Gravity & Set-Down Alignment',
    explanation:
      'Controlled orientation, balance, and final placement of structural elements or industrial machinery over foundation mounts and designated landing zones.',
    planningNote:
      'Assesses load mass distribution, designated pick points, and tag-line control clearances.',
    x: 560,
    y: 288,
  },
  {
    id: 'support',
    number: '04',
    label: 'Structural Support',
    role: 'Outriggers, Pads & Ground Bearing',
    explanation:
      'Stabilising outrigger beams and load-spreading mats that transfer crane and lifted mass evenly into prepared ground or structural slabs.',
    planningNote:
      'Site surface strength, underground services, and level pad setup are checked during site review.',
    x: 205,
    y: 356,
  },
  {
    id: 'area',
    number: '05',
    label: 'Operating Area',
    role: 'Slewing Arc & Exclusion Perimeter',
    explanation:
      'The physical site envelope encompassing crane tail swing, boom rotation path, transport delivery lanes, and personnel safety exclusion zones.',
    planningNote:
      'Coordinated alongside site traffic plans, neighbouring structures, and trade schedules.',
    x: 410,
    y: 368,
  },
  {
    id: 'equipment',
    number: '06',
    label: 'Equipment Requirements',
    role: 'Crane Class & Ancillary Gear Selection',
    explanation:
      'Determining the appropriate crane class, counterweight setup, and auxiliary rigging hardware based strictly on verified project lift requirements.',
    planningNote:
      'Exact crane model and load-chart verification are confirmed once project brief details are reviewed.',
    x: 222,
    y: 268,
  },
];

export function EngineeringStudioSection() {
  const [activeId, setActiveId] = useState<string>('boom');
  const activeHotspot = HOTSPOTS.find((h) => h.id === activeId) || HOTSPOTS[0];

  return (
    <section
      id="engineering-studio"
      aria-labelledby="engineering-studio-heading"
      className="bg-eng-grid-dark relative bg-black py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#404040] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                05 · ENGINEERING VISUALISATION STUDIO
              </span>
            </div>
            <h2
              id="engineering-studio-heading"
              className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-white sm:text-5xl lg:text-[54px]"
            >
              PRECISION BEGINS BEFORE THE LIFT.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#A6A9A1]">
              Select any structural checkpoint on the interactive elevation drawing to inspect the
              operational factors reviewed before crane mobilisation.
            </p>
          </div>
        </div>

        {/* Main Studio Grid: Interactive Blueprint SVG (8 cols) + Active Inspection Dossier (4 cols) */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Architectural Crane Elevation Blueprint */}
          <div className="relative flex flex-col justify-between border border-[#404040] bg-[#080808] p-4 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#202E07] pb-3 font-mono text-[11px] text-[#A6A9A1]">
              <span>ELEVATION DRAWING · LIFT GEOMETRY REVIEW</span>
              <span className="text-[#D6F1A7]">SELECT HOTSPOT 01–06</span>
            </div>

            <div className="relative my-4 w-full overflow-x-auto">
              <svg
                viewBox="0 0 720 420"
                className="h-auto min-w-[540px] w-full"
                role="img"
                aria-label="Interactive engineering crane elevation diagram with six selectable operational hotspots"
              >
                {/* Deep Olive Structural Measurement Arcs & Datum Guides */}
                <path
                  d="M 225 320 A 260 260 0 0 1 560 90"
                  fill="none"
                  stroke="#202E07"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 225 320 A 350 350 0 0 1 635 320"
                  fill="none"
                  stroke="#202E07"
                  strokeWidth="1.5"
                />

                {/* Vertical Elevation Ruler on Left */}
                <line x1="42" y1="60" x2="42" y2="375" stroke="#404040" strokeWidth="1" />
                {[60, 140, 220, 300, 375].map((yPos, i) => (
                  <g key={yPos}>
                    <line x1="34" y1={yPos} x2="50" y2={yPos} stroke="#404040" strokeWidth="1" />
                    <text
                      x="10"
                      y={yPos + 4}
                      fill="#A6A9A1"
                      fontSize="9"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      EL-0{5 - i}
                    </text>
                  </g>
                ))}

                {/* Ground Baseline & Operating Area Envelope */}
                <line x1="42" y1="375" x2="688" y2="375" stroke="#FFFFFF" strokeWidth="1.4" />
                <rect
                  x="108"
                  y="362"
                  width="540"
                  height="13"
                  fill={activeId === 'area' ? '#D6F1A7' : '#202E07'}
                  fillOpacity={activeId === 'area' ? '0.28' : '0.45'}
                  stroke={activeId === 'area' ? '#D6F1A7' : '#404040'}
                  strokeWidth="1"
                  className="transition-all duration-300"
                />
                <text
                  x="355"
                  y="396"
                  fill={activeId === 'area' ? '#D6F1A7' : '#A6A9A1'}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  OPERATING RADIUS &amp; EXCLUSION ENVELOPE
                </text>

                {/* Crane Structural Support / Outriggers & Pads */}
                <g
                  className="transition-all duration-300"
                  stroke={activeId === 'support' ? '#D6F1A7' : '#FFFFFF'}
                >
                  <line x1="126" y1="344" x2="126" y2="374" strokeWidth="2.5" />
                  <line x1="296" y1="344" x2="296" y2="374" strokeWidth="2.5" />
                  <rect
                    x="108"
                    y="369"
                    width="36"
                    height="6"
                    fill={activeId === 'support' ? '#D6F1A7' : '#202E07'}
                    strokeWidth="1.2"
                  />
                  <rect
                    x="278"
                    y="369"
                    width="36"
                    height="6"
                    fill={activeId === 'support' ? '#D6F1A7' : '#202E07'}
                    strokeWidth="1.2"
                  />
                </g>

                {/* Crane Carrier Chassis & Superstructure (Equipment Requirements) */}
                <g
                  className="transition-all duration-300"
                  stroke={activeId === 'equipment' ? '#D6F1A7' : '#FFFFFF'}
                >
                  <rect
                    x="120"
                    y="316"
                    width="184"
                    height="26"
                    fill="#111111"
                    strokeWidth="1.6"
                  />
                  {/* Operator Cab */}
                  <polygon
                    points="262,316 298,316 306,292 262,292"
                    fill="#191919"
                    strokeWidth="1.4"
                  />
                  {/* Slewing Upper Deck & Counterweight */}
                  <rect
                    x="132"
                    y="274"
                    width="118"
                    height="42"
                    fill={activeId === 'equipment' ? '#202E07' : '#141414'}
                    strokeWidth="1.6"
                  />
                  <rect x="122" y="278" width="22" height="32" fill="#202E07" stroke="#D6F1A7" strokeWidth="1" />
                  {/* Multi-Axle Wheels */}
                  {[152, 186, 224, 260].map((cx) => (
                    <circle key={cx} cx={cx} cy="356" r="14" fill="#000000" strokeWidth="1.5" />
                  ))}
                </g>

                {/* Crane Boom (Lattice / Telescopic Engineering Assembly) */}
                <g
                  className="transition-all duration-300"
                  stroke={activeId === 'boom' ? '#D6F1A7' : '#FFFFFF'}
                >
                  {/* Main structural chords */}
                  <line x1="210" y1="286" x2="554" y2="74" strokeWidth="2.4" />
                  <line x1="226" y1="302" x2="564" y2="88" strokeWidth="2.4" />
                  {/* Internal lattice bracing */}
                  <path
                    d="M 226 302 L 266 252 L 284 266 L 324 216 L 342 230 L 382 180 L 400 194 L 440 144 L 458 158 L 498 108 L 516 122 L 554 74"
                    fill="none"
                    strokeWidth="1.1"
                    strokeOpacity="0.85"
                  />
                  {/* Boom hydraulic luffing piston */}
                  <line
                    x1="242"
                    y1="306"
                    x2="338"
                    y2="218"
                    stroke="#D6F1A7"
                    strokeWidth="2.4"
                  />
                  {/* Boom head sheave */}
                  <circle cx="560" cy="82" r="11" fill="#202E07" stroke="#D6F1A7" strokeWidth="1.8" />
                </g>

                {/* Hoist Wire Ropes & Lifting Hook Block */}
                <g className="animate-plumb">
                  <line
                    x1="556"
                    y1="93"
                    x2="556"
                    y2="162"
                    stroke={activeId === 'hook' ? '#D6F1A7' : '#FFFFFF'}
                    strokeWidth="1.5"
                  />
                  <line
                    x1="564"
                    y1="93"
                    x2="564"
                    y2="162"
                    stroke={activeId === 'hook' ? '#D6F1A7' : '#FFFFFF'}
                    strokeWidth="1.5"
                  />
                  {/* Hook Block */}
                  <polygon
                    points="546,162 574,162 568,188 552,188"
                    fill={activeId === 'hook' ? '#D6F1A7' : '#202E07'}
                    stroke="#D6F1A7"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 560 188 L 560 202 C 560 212 548 214 546 206"
                    fill="none"
                    stroke="#D6F1A7"
                    strokeWidth="2.2"
                  />

                  {/* Spreader Bar & Load Positioning Assembly */}
                  <line x1="560" y1="205" x2="508" y2="236" stroke="#A6A9A1" strokeWidth="1.3" />
                  <line x1="560" y1="205" x2="612" y2="236" stroke="#A6A9A1" strokeWidth="1.3" />
                  <line x1="504" y1="236" x2="616" y2="236" stroke="#D6F1A7" strokeWidth="2.6" />
                  <line x1="516" y1="236" x2="516" y2="262" stroke="#FFFFFF" strokeWidth="1.3" />
                  <line x1="604" y1="236" x2="604" y2="262" stroke="#FFFFFF" strokeWidth="1.3" />

                  {/* Suspended Industrial Load Geometry */}
                  <rect
                    x="500"
                    y="262"
                    width="120"
                    height="52"
                    fill={activeId === 'load' ? '#D6F1A7' : '#191919'}
                    fillOpacity={activeId === 'load' ? '0.2' : '0.9'}
                    stroke={activeId === 'load' ? '#D6F1A7' : '#FFFFFF'}
                    strokeWidth="1.8"
                  />
                  {/* Load Centre of Gravity Crosshair */}
                  <circle cx="560" cy="288" r="7" fill="none" stroke="#D6F1A7" strokeWidth="1.2" />
                  <line x1="548" y1="288" x2="572" y2="288" stroke="#D6F1A7" strokeWidth="1" />
                  <line x1="560" y1="276" x2="560" y2="300" stroke="#D6F1A7" strokeWidth="1" />
                </g>

                {/* Vertical Plumb Drop Guide to Ground Target */}
                <line
                  x1="560"
                  y1="318"
                  x2="560"
                  y2="375"
                  stroke="#D6F1A7"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  className="animate-dash-flow"
                />

                {/* Interactive Clickable Hotspots */}
                {HOTSPOTS.map((spot) => {
                  const isSelected = spot.id === activeId;
                  return (
                    <g
                      key={spot.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${spot.label}`}
                      onClick={() => setActiveId(spot.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveId(spot.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle
                        cx={spot.x}
                        cy={spot.y}
                        r={isSelected ? 18 : 13}
                        fill={isSelected ? '#D6F1A7' : '#202E07'}
                        fillOpacity={isSelected ? 0.25 : 0.75}
                        stroke="#D6F1A7"
                        strokeWidth={isSelected ? 2 : 1.2}
                      />
                      <circle
                        cx={spot.x}
                        cy={spot.y}
                        r="8"
                        fill={isSelected ? '#D6F1A7' : '#000000'}
                        stroke="#D6F1A7"
                        strokeWidth="1.5"
                      />
                      <text
                        x={spot.x}
                        y={spot.y + 3.5}
                        textAnchor="middle"
                        fill={isSelected ? '#000000' : '#D6F1A7'}
                        fontSize="8.5"
                        fontWeight="700"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {spot.number}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Technical Note */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#404040] pt-3 font-mono text-[11px] text-[#A6A9A1]">
              <span>ILLUSTRATIVE LIFT GEOMETRY · NON-SCALE DIAGRAM</span>
              <span>SPECIFICATIONS CONFIRMED PER ACTUAL LIFT BRIEF</span>
            </div>
          </div>

          {/* Right Inspection Panel + Hotspot Selector List */}
          <div className="flex flex-col justify-between border border-[#404040] bg-[#191919] p-6 sm:p-8 lg:col-span-4">
            <div>
              {/* Compact 6-Button Hotspot Switcher */}
              <div className="grid grid-cols-2 gap-2 border-b border-[#404040] pb-6">
                {HOTSPOTS.map((spot) => {
                  const selected = spot.id === activeId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      aria-pressed={selected}
                      className={`flex min-h-[42px] items-center gap-2 border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                        selected
                          ? 'border-[#D6F1A7] bg-[#D6F1A7] font-semibold text-black'
                          : 'border-[#404040] bg-black text-[#E9EBE5] hover:border-[#D6F1A7] hover:text-[#D6F1A7]'
                      }`}
                    >
                      <span className="tabular-nums opacity-75">{spot.number}</span>
                      <span className="truncate">{spot.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Hotspot Technical Explanation */}
              <div className="mt-7">
                <div className="flex items-center justify-between">
                  <span className="bg-[#202E07] px-2.5 py-1 font-mono text-xs text-[#D6F1A7]">
                    CHECKPOINT {activeHotspot.number} / 06
                  </span>
                  <span className="font-mono text-[11px] text-[#A6A9A1]">PRE-LIFT REVIEW</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {activeHotspot.label}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#D6F1A7]">{activeHotspot.role}</p>

                <p className="mt-5 text-sm leading-relaxed text-[#E9EBE5] sm:text-base">
                  {activeHotspot.explanation}
                </p>

                <div className="mt-6 border border-[#404040] bg-black p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#D6F1A7]">
                    SITE PLANNING CONSIDERATION
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A6A9A1]">
                    {activeHotspot.planningNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#404040] pt-6">
              <Link
                to="/quote"
                className="flex min-h-[48px] w-full items-center justify-between bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white"
              >
                <span>Plan Your Lift With Our Team</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
