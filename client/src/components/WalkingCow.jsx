import React from 'react';

// Turns a list of points into a smooth, closed, wavy blob (SVG path).
function blobPath(points) {
  const n = points.length;
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(2)} ${c1y.toFixed(2)} ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${p2[0]} ${p2[1]}`;
  }
  return d + ' Z';
}

// Change these points to change the shape of the pink blob (box is 100 x 100).
const SHAPE = blobPath([
  [46, 6], [70, 3], [92, 18], [97, 44], [91, 68], [80, 90], [56, 97], [30, 92], [10, 78], [4, 52], [8, 26], [26, 10],
]);

export default function WalkingCow() {
  return (
    <div className="relative w-full max-w-sm mx-auto aspect-square">
      {/* Pink wavy shape, with a thin outline just outside it */}
      <svg viewBox="-10 -10 120 120" className="absolute -inset-[8%] w-[116%] h-[116%]" aria-hidden="true">
        <path d={SHAPE} fill="#ffc9e1" />
        <path d={SHAPE} fill="none" stroke="#e6a9c9" strokeWidth="0.6"
          transform="translate(-4 -3) rotate(-4 50 50) scale(1.03) translate(-1.5 -1.5)" />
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
