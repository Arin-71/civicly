import React, { useState } from 'react';
import { MapPin, Crosshair } from 'lucide-react';
import { Complaint } from '../data/types';
import { WARDS } from '../data/mockData';
import { StatusBadge } from './UI';

interface InteractiveMapProps {
  complaints?: Complaint[];
  onSelectComplaint?: (complaint: Complaint) => void;
  pickerMode?: boolean;
  selectedCoords?: { x: number; y: number };
  onPickCoords?: (coords: { x: number; y: number; ward: string }) => void;
  heightClass?: string;
}

const resolveWard = (x: number, y: number): string => {
  if (y < 34 && x < 50) return WARDS[0];
  if (y >= 30 && y <= 60 && x >= 35 && x <= 68) return WARDS[1];
  if (x > 65) return WARDS[2];
  if (y > 55 && x < 42) return WARDS[3];
  if (x < 35) return WARDS[4];
  return WARDS[5];
};

const pinColor = (status: Complaint['status']) => {
  if (status === 'Resolved') return 'bg-emerald-600 ring-emerald-500/25';
  if (status === 'In Progress') return 'bg-indigo-600 ring-indigo-500/25';
  if (status === 'Assigned') return 'bg-blue-600 ring-blue-500/25';
  if (status === 'Under Review') return 'bg-amber-500 ring-amber-500/25';
  return 'bg-slate-700 ring-slate-500/25';
};

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  complaints = [],
  onSelectComplaint,
  pickerMode = false,
  selectedCoords,
  onPickCoords,
  heightClass = 'h-72',
}) => {
  const [hovered, setHovered] = useState<Complaint | null>(null);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pickerMode || !onPickCoords) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(6, Math.min(94, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(8, Math.min(92, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    onPickCoords({ x, y, ward: resolveWard(x, y) });
  };

  return (
    <div
      onClick={handleMapClick}
      className={`relative w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0D1320] ${heightClass} ${
        pickerMode ? 'cursor-crosshair' : ''
      }`}
    >
      <svg
        viewBox="0 0 800 420"
        preserveAspectRatio="none"
        className="h-full w-full select-none"
        aria-hidden="true"
      >
        <path
          d="M620,0 C650,120 590,260 660,420 L740,420 C670,260 720,120 695,0 Z"
          className="fill-sky-100/70 dark:fill-sky-950/40"
        />
        <rect
          x="180"
          y="235"
          width="145"
          height="95"
          rx="12"
          className="fill-emerald-100/60 dark:fill-emerald-950/30"
        />
        <rect
          x="45"
          y="40"
          width="110"
          height="75"
          rx="10"
          className="fill-emerald-100/45 dark:fill-emerald-950/20"
        />
        <g className="stroke-slate-200/90 dark:stroke-slate-800" strokeWidth="1.5" fill="none">
          <line x1="0" y1="90" x2="800" y2="90" />
          <line x1="0" y1="185" x2="800" y2="185" />
          <line x1="0" y1="295" x2="800" y2="295" />
          <line x1="150" y1="0" x2="150" y2="420" />
          <line x1="340" y1="0" x2="340" y2="420" />
          <line x1="510" y1="0" x2="510" y2="420" />
          <line x1="690" y1="0" x2="690" y2="420" />
        </g>
        <path
          d="M0,185 Q340,175 800,195"
          className="stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="3.5"
          fill="none"
        />
        <path
          d="M340,0 L340,420"
          className="stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="3"
          fill="none"
        />
        <g className="fill-slate-400 dark:fill-slate-600 text-[11px] font-medium uppercase tracking-wider">
          <text x="60" y="30">Northgate</text>
          <text x="355" y="170">Civic Center</text>
          <text x="645" y="65">Riverfront</text>
          <text x="195" y="285">Oakridge</text>
          <text x="365" y="380">Southpark</text>
        </g>
      </svg>

      {pickerMode && selectedCoords && (
        <div
          style={{ left: `${selectedCoords.x}%`, top: `${selectedCoords.y}%` }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
        >
          <div className="flex flex-col items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-800 text-white shadow-md ring-4 ring-emerald-500/30 dark:bg-emerald-500 dark:text-slate-950">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="mt-1 rounded bg-navy-800 px-1.5 py-0.5 text-[10px] font-medium text-white shadow dark:bg-slate-800">
              Pin placed
            </div>
          </div>
        </div>
      )}

      {!pickerMode &&
        complaints.map((c) => (
          <button
            key={c.id}
            type="button"
            style={{ left: `${c.location.x}%`, top: `${c.location.y}%` }}
            onMouseEnter={() => setHovered(c)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(c)}
            onClick={() => onSelectComplaint?.(c)}
            aria-label={`${c.id}: ${c.title}`}
            className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full text-white shadow ring-4 transition-transform hover:scale-125 focus:outline-none focus:scale-125 ${pinColor(
              c.status
            )}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </button>
        ))}

      {!pickerMode && hovered && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 max-w-xs rounded-lg border border-slate-200 bg-white/95 p-3 shadow-md dark:border-slate-700 dark:bg-slate-900/95">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {hovered.id}
            </span>
            <StatusBadge status={hovered.status} />
          </div>
          <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
            {hovered.title}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {hovered.location.address}
          </p>
        </div>
      )}

      <div className="absolute right-3 top-3 flex items-center gap-2 rounded-md border border-slate-200/80 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-600 shadow-subtle dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300">
        {pickerMode ? (
          <>
            <Crosshair className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            Click anywhere on map to pin issue
          </>
        ) : (
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-slate-700" /> Open
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-indigo-600" /> Active
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-600" /> Resolved
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
