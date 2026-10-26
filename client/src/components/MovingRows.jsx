import React, { useState } from 'react';

// One horizontally scrolling line. Content is rendered twice so the loop has no gap.
export function Marquee({ children, seconds = 30, reverse = false, className = '' }) {
  return (
    <div className={`marquee ${className}`}>
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`} style={{ '--dur': `${seconds}s` }}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

// Uses the background-removed photo /images/products/<slug>.png for this section only.
// If that file is missing, it falls back to the normal product photo.
function RowImage({ product }) {
  const [useFallback, setUseFallback] = useState(false);

  if (useFallback) {
    return (
      <img src={product.img} alt={product.name} loading="lazy"
        className="h-full w-full object-cover rounded-3xl transition-transform duration-500 group-hover:scale-105" />
    );
  }
  return (
    <img src={`/images/products/${product.slug}.png`} alt={product.name} loading="lazy"
      onError={() => setUseFallback(true)}
      className="max-h-full max-w-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-110" />
  );
}

// Rows of product photos: rows 1 and 3 move left, row 2 moves right.
export function ProductRows({ products, setPage }) {
  const items = products.filter((p) => p.img);
  if (!items.length) return null;

  // Make sure each row is wider than the screen even with only a few products.
  const repeat = (arr) => {
    let out = [...arr];
    while (out.length < 10) out = [...out, ...arr];
    return out;
  };
  const rotate = (arr, n) => [...arr.slice(n % arr.length), ...arr.slice(0, n % arr.length)];

  const rows = [
    { list: repeat(items), seconds: 50, reverse: false },
    { list: repeat(rotate(items, 2)).reverse(), seconds: 60, reverse: true },
    { list: repeat(rotate(items, 4)), seconds: 55, reverse: false },
  ];

  return (
    <div className="flex flex-col gap-5">
      {rows.map((row, i) => (
        <Marquee key={i} seconds={row.seconds} reverse={row.reverse} className="marquee-fade">
          {row.list.map((p, k) => (
            <button key={k} onClick={() => setPage(`product-detail-${p.id}`)}
              className="group mx-3 w-40 sm:w-52 shrink-0 text-center cursor-pointer">
              <div className="h-40 sm:h-52 flex items-end justify-center">
                <RowImage product={p} />
              </div>
              <p className="mt-2 text-xs sm:text-sm font-700 text-[#1a1127] truncate">{p.name}</p>
            </button>
          ))}
        </Marquee>
      ))}
    </div>
  );
}