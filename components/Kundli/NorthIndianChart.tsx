
import React from 'react';

export interface PlanetPosition {
  name: string; // e.g. "Sun", "Moo"
  house: number; // 1 to 12
  rashi: number; // 1 to 12
}

interface NorthIndianChartProps {
  title: string;
  planets: PlanetPosition[];
  ascendantRashi: number;
}

const NorthIndianChart: React.FC<NorthIndianChartProps> = ({ title, planets, ascendantRashi }) => {
  // House coordinates in a 100x100 SVG grid
  const houseCoords: Record<number, { x: number; y: number }> = {
    1: { x: 50, y: 35 },
    2: { x: 25, y: 20 },
    3: { x: 15, y: 30 },
    4: { x: 30, y: 50 },
    5: { x: 15, y: 70 },
    6: { x: 25, y: 80 },
    7: { x: 50, y: 65 },
    8: { x: 75, y: 80 },
    9: { x: 85, y: 70 },
    10: { x: 70, y: 50 },
    11: { x: 85, y: 30 },
    12: { x: 75, y: 20 },
  };

  // Corner coordinates for Rashi numbers (relative to house center or fixed)
  const rashiCoords: Record<number, { x: number; y: number }> = {
    1: { x: 50, y: 44 },
    2: { x: 22, y: 44 },
    3: { x: 22, y: 56 },
    4: { x: 44, y: 50 },
    5: { x: 22, y: 66 },
    6: { x: 34, y: 78 },
    7: { x: 50, y: 56 },
    8: { x: 66, y: 78 },
    9: { x: 78, y: 66 },
    10: { x: 56, y: 50 },
    11: { x: 78, y: 44 },
    12: { x: 66, y: 34 },
  };

  const getRashiForHouse = (house: number) => {
    let r = (ascendantRashi + (house - 1)) % 12;
    return r === 0 ? 12 : r;
  };

  const planetsByHouse = planets.reduce((acc, p) => {
    if (!acc[p.house]) acc[p.house] = [];
    acc[p.house].push(p.name);
    return acc;
  }, {} as Record<number, string[]>);

  return (
    <div className="flex flex-col items-center bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-white/10 shadow-xl">
      <h3 className="font-mystic text-lg text-zinc-900 dark:text-white mb-6 uppercase tracking-widest">{title}</h3>
      <div className="relative w-full aspect-square max-w-[400px]">
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-zinc-300 dark:stroke-zinc-700 fill-none" strokeWidth="0.5">
          {/* Main Grid */}
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="0" x2="100" y2="100" />
          <line x1="100" y1="0" x2="0" y2="100" />
          <line x1="50" y1="0" x2="0" y2="50" />
          <line x1="0" y1="50" x2="50" y2="100" />
          <line x1="50" y1="100" x2="100" y2="50" />
          <line x1="100" y1="50" x2="50" y2="0" />

          {/* Rashi Numbers */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => {
            const rashi = getRashiForHouse(h);
            const pos = rashiCoords[h] || {x:0, y:0};
            return (
              <text key={h} x={pos.x} y={pos.y} className="fill-orange-500 font-bold text-[4px]" textAnchor="middle" dominantBaseline="middle">
                {rashi}
              </text>
            );
          })}

          {/* Planets */}
          {Object.entries(planetsByHouse).map(([houseStr, planetList]) => {
            const h = parseInt(houseStr);
            const pos = houseCoords[h] || {x:50, y:50};
            return (
              <text key={h} x={pos.x} y={pos.y} className="fill-zinc-800 dark:fill-zinc-200 text-[4px] font-medium" textAnchor="middle">
                {planetList.map((p, i) => (
                  <tspan key={p} x={pos.x} dy={i === 0 ? 0 : 5}>{p}</tspan>
                ))}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default NorthIndianChart;
