'use client';

import { useState } from 'react';
import Image from 'next/image';

/** Turns a list of points measured on the official 690 x 890 file into a CSS clip path */
const area = (points: [number, number][]) =>
  `polygon(evenodd, ${points.map(([x, y]) => `${((x / 690) * 100).toFixed(2)}% ${((y / 890) * 100).toFixed(2)}%`).join(', ')})`;

// Same order as messages → about.logo.symbols. null = the full logo with its two colours.
const PARTS: (string[] | null)[] = [
  [area([[0, 304], [690, 304], [690, 555], [0, 555]])],
  [
    area([[339, 0], [497, 157], [339, 314], [181, 157]]),
    area([[341, 604], [504, 768], [376, 890], [305, 890], [178, 768]]),
  ],
  [area([
    // outside edge, then back along the inside edge: only the silhouette is left
    [207, 132], [113, 132], [113, 697], [305, 890], [376, 890], [585, 682], [585, 132], [471, 132], [339, 0], [207, 132],
    [233, 191], [173, 191], [173, 672], [330, 830], [355, 830], [525, 660], [525, 191], [445, 191], [339, 85], [233, 191],
  ])],
  null,
];

/** The logo explained: pointing at a meaning lights up the matching part of the official emblem. */
export default function EmblemAnatomy({ symbols }: { symbols: { title: string; desc: string }[] }) {
  const [active, setActive] = useState(0);
  const whole = PARTS[active] === null;
  const fade = 'transition-opacity duration-500 motion-reduce:transition-none';

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div aria-hidden="true" className="relative flex h-[19rem] items-center justify-center sm:h-[26rem] lg:h-[34rem]">
        <div dir="ltr" className={`relative aspect-[690/890] h-full ${fade} ${whole ? 'opacity-0' : 'opacity-100'}`}>
          <Image src="/brand/Nidam-01.png" alt="" width={690} height={890} className="h-full w-full opacity-[0.16]" />
          {PARTS.map((clips, i) => clips?.map((clipPath) => (
            <Image
              key={clipPath} src="/brand/Nidam-01.png" alt="" width={690} height={890} style={{ clipPath }}
              className={`absolute inset-0 h-full w-full ${fade} ${active === i ? 'opacity-100' : 'opacity-0'}`}
            />
          )))}
        </div>
        <Image src="/brand/Nidam-02.png" alt="" width={2016} height={534} sizes="(min-width: 1024px) 560px, 90vw" className={`absolute h-auto w-full max-w-[34rem] ${fade} ${whole ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      <ul className="space-y-1">
        {symbols.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              aria-pressed={active === i}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="group w-full rounded-[12px] px-5 py-5 text-start transition-colors duration-300 aria-pressed:bg-nidam-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green sm:px-7"
            >
              <span className="block text-2xl font-semibold tracking-[-0.02em] text-nidam-muted transition-colors duration-300 group-aria-pressed:text-nidam-navy sm:text-3xl">{s.title}</span>
              <span className="mt-1.5 block max-w-[48ch] leading-relaxed text-nidam-muted">{s.desc}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
