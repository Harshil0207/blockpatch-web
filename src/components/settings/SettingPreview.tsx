'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BLOCK_COLOR_HEX, type BlockColorName } from '@/content/site';

export type SettingKey = 'motion' | 'effects' | 'sfx' | 'music' | 'haptics';

interface SettingPreviewProps {
  setting: SettingKey;
  on: boolean;
  color: BlockColorName;
}

const EASE = [0.32, 0.72, 0, 1] as const;

/**
 * A small animated illustration for each setting. Switching the preview on or off changes
 * only this picture. Reduced motion, from the visitor's own system setting, freezes every one.
 */
export function SettingPreview({ setting, on, color }: SettingPreviewProps) {
  const reduced = useReducedMotion();
  const live = on && !reduced;
  const fill = BLOCK_COLOR_HEX[color];

  return (
    <div
      role="img"
      aria-label={`${setting} preview, ${on ? 'on' : 'off'}`}
      className="relative flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-ink sm:h-64"
    >
      {setting === 'motion' ? (
        <motion.div
          className="h-20 w-20 rounded-2xl"
          style={{ backgroundColor: fill, boxShadow: `0 8px 0 0 ${fill}66` }}
          animate={live ? { y: [0, -44, 0], rotate: [0, 8, 0] } : { y: 0, rotate: 0 }}
          transition={live ? { duration: 1.4, repeat: Infinity, ease: EASE } : { duration: 0.4, ease: EASE }}
        />
      ) : null}

      {setting === 'effects' ? (
        <div className="relative h-24 w-24">
          {Array.from({ length: 8 }).map((_, index) => {
            const angle = (index / 8) * Math.PI * 2;
            const distance = on ? 88 : 0;
            return (
              <motion.span
                key={index}
                className="absolute top-1/2 left-1/2 block h-4 w-4 rounded-sm"
                style={{ backgroundColor: index % 2 ? fill : '#ffffff', marginLeft: -8, marginTop: -8 }}
                animate={
                  live
                    ? { x: [0, Math.cos(angle) * distance], y: [0, Math.sin(angle) * distance], opacity: [1, 0], scale: [0.6, 1] }
                    : { x: Math.cos(angle) * (on ? 40 : 0), y: Math.sin(angle) * (on ? 40 : 0), opacity: on ? 1 : 0.4, scale: 0.6 }
                }
                transition={live ? { duration: 1.6, repeat: Infinity, ease: 'easeOut', delay: index * 0.02 } : { duration: 0.4 }}
              />
            );
          })}
        </div>
      ) : null}

      {setting === 'sfx' ? (
        <div className="flex items-end gap-3">
          {[0, 1, 2].map(index => (
            <motion.span
              key={index}
              className="block w-6 rounded-lg"
              style={{ backgroundColor: fill }}
              animate={live ? { height: [40, 96, 40] } : { height: on ? 72 : 24 }}
              transition={live ? { duration: 0.9, repeat: Infinity, ease: EASE, delay: index * 0.18 } : { duration: 0.4 }}
            />
          ))}
        </div>
      ) : null}

      {setting === 'music' ? (
        <div className="flex items-center gap-2">
          {Array.from({ length: 9 }).map((_, index) => (
            <motion.span
              key={index}
              className="block w-2.5 rounded-full"
              style={{ backgroundColor: fill }}
              animate={live ? { height: [16, 84 - (index % 3) * 18, 16] } : { height: on ? 48 : 12 }}
              transition={live ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut', delay: index * 0.09 } : { duration: 0.4 }}
            />
          ))}
        </div>
      ) : null}

      {setting === 'haptics' ? (
        <motion.div
          className="h-20 w-20 rounded-2xl"
          style={{ backgroundColor: fill, boxShadow: `0 8px 0 0 ${fill}66` }}
          animate={live ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
          transition={live ? { duration: 0.5, repeat: Infinity, repeatDelay: 1.1, ease: 'linear' } : { duration: 0.2 }}
        />
      ) : null}
    </div>
  );
}
