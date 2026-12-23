/**
 * The board shown in the hero. Shared by the WebGL scene and the static fallback so both
 * show the same position. Row 7 is one piece short: the blue piece flies in from the front
 * and completes it, so the row clears.
 *
 * Letters map to the game's piece colors: b blue, p purple, o orange, g green, y yellow,
 * r red, c cyan, k pink, and '.' is an empty cell.
 */
export const BOARD_ROWS: ReadonlyArray<string> = [
  '........',
  '........',
  '....cc..',
  '...ccyy.',
  '..ppyyyy',
  'bbppgg..',
  'ooggyy.r',
  'pp...ccc',
];

/** Columns of the gap in the last row, which the incoming piece fills. */
export const GAP_COLUMNS: ReadonlyArray<number> = [2, 3, 4];
export const LAST_ROW = BOARD_ROWS.length - 1;
export const PIECE_KEY = 'b';

export const BLOCK_HEX: Readonly<Record<string, string>> = {
  b: '#3d8bff',
  p: '#9b5cff',
  o: '#ff8a2b',
  g: '#33d17a',
  y: '#ffd23f',
  r: '#ff4d5e',
  c: '#2ec8e6',
  k: '#ff5cb4',
};
