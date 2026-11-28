import React from 'react';

// Where each ice cream sits (top / left in %), how big it is (px), how much it is tilted,
// and how fast / when it starts floating. Change the numbers to move or resize them.
const ICONS = [
  { top: '5%',  left: '4%',  size: 56, tilt: -18, dur: 7,   delay: 0 },
  { top: '12%', left: '30%', size: 40, tilt: 14,  dur: 8,   delay: 1.2 },
  { top: '7%',  left: '58%', size: 48, tilt: -8,  dur: 6.5, delay: 2.4 },
  { top: '16%', left: '88%', size: 60, tilt: 20,  dur: 7.5, delay: 0.6 },
  { top: '36%', left: '10%', size: 44, tilt: 12,  dur: 8.5, delay: 3 },
  { top: '42%', left: '47%', size: 36, tilt: -14, dur: 6,   delay: 1.8 },
  { top: '38%', left: '76%', size: 52, tilt: -20, dur: 7,   delay: 2.8 },
  { top: '60%', left: '3%',  size: 58, tilt: 18,  dur: 8,   delay: 0.9 },
  { top: '64%', left: '27%', size: 42, tilt: -10, dur: 6.8, delay: 3.4 },
  { top: '58%', left: '62%', size: 46, tilt: 16,  dur: 7.2, delay: 1.5 },
  { top: '70%', left: '91%', size: 54, tilt: -16, dur: 8.2, delay: 2.1 },
  { top: '86%', left: '14%', size: 50, tilt: -12, dur: 7.4, delay: 0.3 },
  { top: '88%', left: '44%', size: 38, tilt: 10,  dur: 6.6, delay: 2.6 },
  { top: '84%', left: '74%', size: 56, tilt: 18,  dur: 7.8, delay: 1 },
];

// One ice cream drawn with thin pink lines (scoop, wavy rim, cone with twist lines)
function IceCream({ size }) {
  return (
    <svg viewBox="0 0 48 80" width={size} height={(size * 80) / 48} fill="none"
      stroke="#f7b9d3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* scoop */}
      <path d="M8 30 C6 9 42 9 40 30" />
      {/* wavy rim */}
      <path d="M8 30 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0" />
      {/* cone */}
      <path d="M12 35 L24 75 L36 35" />
      {/* twist lines on the cone */}
      <path d="M14.5 42 L32 48 M17.5 52 L29.5 56.5 M20.5 62 L27.5 64.5" />
      {/* sprinkles */}
      <circle cx="19" cy="21" r="1" /><circle cx="28" cy="17" r="1" /><circle cx="31" cy="25" r="1" />
    </svg>
  );
}

// A fixed layer BEHIND the whole website. It never blocks clicks.
export default function FloatingIcecreams() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {ICONS.map((ic, i) => (
        <div key={i} className="floating-icecream absolute"
          style={{ top: ic.top, left: ic.left, '--tilt': `${ic.tilt}deg`, '--dur': `${ic.dur}s`, '--delay': `${ic.delay}s` }}>
          <IceCream size={ic.size} />
        </div>
      ))}
    </div>
  );
}
