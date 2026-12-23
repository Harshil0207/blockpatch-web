/** Three by three block mark, drawn from the game's piece colors. Decorative: the wordmark carries the name. */
const CELLS: ReadonlyArray<[number, number, string]> = [
  [0, 0, '#3d8bff'],
  [1, 0, '#9b5cff'],
  [2, 0, '#2ec8e6'],
  [0, 1, '#ff8a2b'],
  [1, 1, '#ffd23f'],
  [2, 1, '#33d17a'],
  [1, 2, '#ff4d5e'],
  [2, 2, '#ff5cb4'],
];

export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 3" className={className} aria-hidden="true" focusable="false">
      {CELLS.map(([x, y, fill]) => (
        <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.18} fill={fill} />
      ))}
    </svg>
  );
}
