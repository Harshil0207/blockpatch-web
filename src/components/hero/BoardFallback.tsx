import { BLOCK_HEX, BOARD_ROWS, GAP_COLUMNS, LAST_ROW, PIECE_KEY } from './boardLayout';

/**
 * Static stand in for the 3D board. It is the loading state and the no-WebGL state, so the
 * hero never shows an empty box. It draws the board after the piece lands, before the clear.
 */
export function BoardFallback({ className = '' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="A Blockpatch board with a blue piece completing the bottom row"
      className={`grid aspect-square w-full max-w-[460px] grid-cols-8 gap-1 rounded-3xl bg-panel p-3 ${className}`}
    >
      {BOARD_ROWS.flatMap((row, r) =>
        row.split('').map((cell, c) => {
          const landed = r === LAST_ROW && GAP_COLUMNS.includes(c);
          const key = landed ? PIECE_KEY : cell;
          const fill = key === '.' ? undefined : BLOCK_HEX[key];
          return (
            <span
              key={`${r}-${c}`}
              aria-hidden="true"
              className={`rounded-xl ${fill ? '' : 'bg-raised'}`}
              style={fill ? { backgroundColor: fill } : undefined}
            />
          );
        }),
      )}
    </div>
  );
}
