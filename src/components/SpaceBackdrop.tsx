import React, { useMemo } from 'react';
import { makeShadow } from '../lib/stars';

// One starfield behind the entire page. Fixed to the viewport and fully
// static — painted once, composited forever — so the same stars sit behind
// every section with zero scroll/idle cost.
const VW = 2200;
const VH = 1300;

interface LayerConfig {
  count: number;
  size: number;
  color: string;
}

const layers: LayerConfig[] = [
  { count: 150, size: 1, color: 'rgba(255,255,255,0.45)' },
  { count: 80, size: 1.5, color: 'rgba(214,230,255,0.6)' },
  { count: 36, size: 2, color: 'rgba(255,255,255,0.85)' },
];

const SpaceBackdrop: React.FC = () => {
  const shadows = useMemo(
    () => layers.map((l) => makeShadow(l.count, l.color, VW, VH)),
    []
  );

  return (
    <div className="space-backdrop" aria-hidden="true">
      {layers.map((l, i) => (
        <div
          key={i}
          className="space-backdrop-layer"
          style={{ width: l.size, height: l.size, boxShadow: shadows[i] }}
        />
      ))}
    </div>
  );
};

export default SpaceBackdrop;
