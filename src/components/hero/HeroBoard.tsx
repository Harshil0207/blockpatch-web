'use client';

import dynamic from 'next/dynamic';
import { BoardFallback } from './BoardFallback';

/*
 * Three.js is loaded only in the browser, after the static HTML is painted. Until the chunk
 * arrives, the visitor sees the static board, so the 3D loads without a blank stage.
 */
const BoardCanvas = dynamic(() => import('./BoardCanvas'), {
  ssr: false,
  loading: () => <BoardFallback />,
});

export function HeroBoard() {
  return (
    <div className="flex w-full justify-center">
      <BoardCanvas />
    </div>
  );
}
