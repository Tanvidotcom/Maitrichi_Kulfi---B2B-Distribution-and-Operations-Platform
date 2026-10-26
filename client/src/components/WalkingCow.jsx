import React from 'react';

// Builds a scalloped (wavy-edge) circle as an SVG path.
// lobes = how many bumps around the edge, depth = how deep each bump is.
function scallopPath(lobes = 12, radius = 46, depth = 2.6) {
  const points = [];
  const steps = 360;
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const r = radius + depth * Math.cos(angle * lobes);
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return points.join(' ') + ' Z';
}

const SHAPE = scallopPath();

export default function WalkingCow() {
  return (
    <div className="relative w-full max-w-sm mx-auto aspect-square">
      {/* Beige scalloped shape */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-xl" aria-hidden="true">
        <path d={SHAPE} fill="#f5e6d0" />
      </svg>

      {/* Shadow on the ground (shrinks a little at every step) */}
      <div className="cow-shadow absolute left-1/2 bottom-[13%] w-[42%] h-[5%] rounded-[50%] bg-[#8a6f55]/25 blur-sm" />

            {/* The cow: two legs (behind) + body (in front), so the legs can step on their own */}
      <div className="cow-walk absolute left-1/2 bottom-[14%] h-[74%] aspect-[616/685] select-none">
        <img src="/images/cow-leg-left.png"  alt="" className="cow-layer cow-leg-left"  draggable="false" />
        <img src="/images/cow-leg-right.png" alt="" className="cow-layer cow-leg-right" draggable="false" />
        <img src="/images/cow-body.png" alt="Maitrichi Kulfi travelling cow mascot" className="cow-layer" draggable="false" />
      </div>
    </div>
  );
}