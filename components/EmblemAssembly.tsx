import Image from 'next/image';

const COLS = 4;
const ROWS = 5;

/** Repeatable "random" number between -1 and 1 (same result on every build) */
const noise = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};

// Each cell of the official logo file is cut along a diagonal, like zellige tiles.
const SHARDS = Array.from({ length: COLS * ROWS * 2 }, (_, i) => {
  const cell = i >> 1;
  const col = cell % COLS;
  const row = Math.floor(cell / COLS);
  const first = i % 2 === 0;
  const falling = (col + row) % 2 === 0;
  const clip = falling
    ? (first ? 'polygon(0 0,100% 0,100% 100%)' : 'polygon(0 0,100% 100%,0 100%)')
    : (first ? 'polygon(0 0,100% 0,0 100%)' : 'polygon(100% 0,100% 100%,0 100%)');
  return { i, col, row, clip };
});

/**
 * The NIDAM emblem putting itself together from scattered tiles. Pure CSS, so it plays before
 * any script loads. The tiles are pieces of the official file, which then fades in on top:
 * the logo is never redrawn.
 */
export default function EmblemAssembly({ className = '' }: { className?: string }) {
  return (
    <div dir="ltr" className={`emblem relative aspect-[690/890] ${className}`}>
      {SHARDS.map(({ i, col, row, clip }) => (
        <span
          key={i}
          aria-hidden="true"
          className="shard absolute bg-no-repeat"
          style={{
            left: `${(col * 100) / COLS}%`,
            top: `${(row * 100) / ROWS}%`,
            width: `${100 / COLS}%`,
            height: `${100 / ROWS}%`,
            backgroundImage: 'url(/brand/Nidam-01.png)',
            backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
            backgroundPosition: `${(col * 100) / (COLS - 1)}% ${(row * 100) / (ROWS - 1)}%`,
            clipPath: clip,
            '--dx': `${Math.round((col - 1.5) * 130 + noise(i) * 190)}px`,
            '--dy': `${Math.round((row - 2) * 100 + noise(i + 90) * 190)}px`,
            '--r': `${Math.round(noise(i + 40) * 200)}deg`,
            '--delay': `${(0.15 + (noise(i + 7) + 1) * 0.22).toFixed(2)}s`,
          } as React.CSSProperties}
        />
      ))}
      <Image src="/brand/Nidam-01.png" alt="" width={690} height={890} priority className="emblem-solid absolute inset-0 h-full w-full" />
    </div>
  );
}
