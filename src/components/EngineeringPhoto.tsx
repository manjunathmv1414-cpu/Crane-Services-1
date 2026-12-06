import React, { useState } from 'react';

interface EngineeringPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  datumCode?: string;
  indexNumber?: string;
  overlayStyle?: 'datum' | 'vector' | 'frame' | 'minimal';
  priority?: boolean;
  scrim?: 'none' | 'bottom' | 'full';
}

export function EngineeringPhoto({
  src,
  alt,
  className = '',
  imgClassName = '',
  datumCode,
  indexNumber,
  overlayStyle = 'datum',
  priority = false,
  scrim = 'none',
}: EngineeringPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden bg-[#191919] select-none ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`photo-monochrome h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      ) : (
        <div className="bg-eng-grid-dark flex h-full min-h-[260px] w-full flex-col items-center justify-center p-8 text-center">
          <svg
            viewBox="0 0 120 80"
            className="mb-4 h-16 w-24 text-[#D6F1A7]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            <line x1="14" y1="68" x2="106" y2="68" />
            <line x1="28" y1="68" x2="72" y2="14" />
            <line x1="72" y1="14" x2="72" y2="48" strokeDasharray="3 3" />
            <rect x="62" y="48" width="20" height="12" />
            <circle cx="72" cy="14" r="3" />
          </svg>
          <span className="font-mono text-xs tracking-wider text-[#D6F1A7]">
            {datumCode || 'INDUSTRIAL LIFTING RECORD'}
          </span>
          <span className="mt-1 max-w-xs text-xs text-[#A6A9A1]">{alt}</span>
        </div>
      )}

      {/* Optional measured contrast scrim */}
      {scrim === 'bottom' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
        />
      )}
      {scrim === 'full' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/45"
        />
      )}

      {/* Signature Pale-Lime (#D6F1A7) Engineering Overlay Layer */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 400 300"
      >
        {/* Corner Registration Calipers (Always crisp architectural detail) */}
        <path
          d="M 14 28 L 14 14 L 28 14"
          fill="none"
          stroke="#D6F1A7"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 372 14 L 386 14 L 386 28"
          fill="none"
          stroke="#D6F1A7"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 14 272 L 14 286 L 28 286"
          fill="none"
          stroke="#D6F1A7"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 372 286 L 386 286 L 386 272"
          fill="none"
          stroke="#D6F1A7"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />

        {overlayStyle === 'datum' && (
          <>
            {/* Vertical plumb datum axis */}
            <line
              x1="358"
              y1="14"
              x2="358"
              y2="286"
              stroke="#D6F1A7"
              strokeOpacity="0.45"
              strokeWidth="1"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
            {/* Elevation tick ladder */}
            <line x1="352" y1="70" x2="364" y2="70" stroke="#D6F1A7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line x1="354" y1="150" x2="364" y2="150" stroke="#D6F1A7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line x1="352" y1="230" x2="364" y2="230" stroke="#D6F1A7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            {/* Crosshair marker */}
            <circle cx="358" cy="150" r="3" fill="#D6F1A7" />
          </>
        )}

        {overlayStyle === 'vector' && (
          <>
            {/* Diagonal structural boom vector */}
            <line
              x1="28"
              y1="272"
              x2="260"
              y2="46"
              stroke="#D6F1A7"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
            />
            {/* Plumb hoist line */}
            <line
              x1="260"
              y1="46"
              x2="260"
              y2="215"
              stroke="#D6F1A7"
              strokeOpacity="0.7"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx="260"
              cy="46"
              r="5"
              fill="none"
              stroke="#D6F1A7"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 252 215 L 268 215 M 260 207 L 260 223"
              stroke="#D6F1A7"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}

        {overlayStyle === 'frame' && (
          <>
            <line
              x1="14"
              y1="252"
              x2="386"
              y2="252"
              stroke="#D6F1A7"
              strokeOpacity="0.35"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="200"
              y1="14"
              x2="200"
              y2="28"
              stroke="#D6F1A7"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="200"
              y1="272"
              x2="200"
              y2="286"
              stroke="#D6F1A7"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}
      </svg>

      {/* Optional Deep-Olive architectural index block */}
      {indexNumber && (
        <div className="pointer-events-none absolute top-4 left-4 bg-[#202E07] px-2.5 py-1 font-mono text-xs font-medium tracking-wider text-[#D6F1A7] tabular-nums">
          {indexNumber}
        </div>
      )}

      {/* Optional technical datum caption */}
      {datumCode && (
        <div className="pointer-events-none absolute bottom-4 left-4 bg-black/80 px-2.5 py-1 font-mono text-[11px] tracking-wider text-[#D6F1A7] border border-[#D6F1A7]/30">
          {datumCode}
        </div>
      )}
    </div>
  );
}
