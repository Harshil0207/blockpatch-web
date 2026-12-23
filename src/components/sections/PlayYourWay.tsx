'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkle, SpeakerHigh, MusicNotes, Vibrate, Wind } from '@phosphor-icons/react';
import { useId, useState } from 'react';
import { BLOCK_COLOR_HEX, GAME_SETTINGS, PLAY_YOUR_WAY } from '@/content/site';
import { SettingPreview, type SettingKey } from '@/components/settings/SettingPreview';
import { playToggleSound } from '@/lib/toggleSound';

const ICONS = {
  motion: Wind,
  effects: Sparkle,
  sfx: SpeakerHigh,
  music: MusicNotes,
  haptics: Vibrate,
} as const;

const EASE = [0.32, 0.72, 0, 1] as const;

const ALL_ON: Record<SettingKey, boolean> = { motion: true, effects: true, sfx: true, music: true, haptics: true };

/**
 * "Play it your way": a console for the game's five settings. Pick a row to bring its preview
 * onto the stage, and flip its switch to turn that illustration on or off. The site stores no
 * settings, so these controls only change the illustrations. The game's own settings are
 * changed inside the app.
 */
export function PlayYourWay() {
  const [selected, setSelected] = useState<SettingKey>('motion');
  const [previews, setPreviews] = useState<Record<SettingKey, boolean>>(ALL_ON);
  const [muted, setMuted] = useState(false);
  const baseId = useId();
  const reduced = useReducedMotion();
  const current = GAME_SETTINGS.find(item => item.key === selected) ?? GAME_SETTINGS[0]!;
  const CurrentIcon = ICONS[current.key];
  const currentHex = BLOCK_COLOR_HEX[current.color];
  const currentOn = previews[current.key];

  const togglePreview = (key: SettingKey) => {
    const next = !previews[key];
    setPreviews(state => ({ ...state, [key]: next }));
    playToggleSound(next, muted);
  };

  return (
    <section id="play-your-way" aria-labelledby="settings-heading" className="mx-auto max-w-6xl px-6 pt-32 pb-32">
      <div className="max-w-[720px]">
        <p className="text-sm font-bold tracking-wide text-block-pink uppercase">Settings</p>
        <h2 id="settings-heading" className="mt-4 text-balance text-5xl leading-none font-bold tracking-tight sm:text-6xl">
          {PLAY_YOUR_WAY.heading}
        </h2>
        <p className="mt-6 text-pretty text-lg text-muted">{PLAY_YOUR_WAY.intro}</p>
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div
          className="relative overflow-hidden rounded-3xl border-2 bg-panel p-6 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:p-8"
          style={{ borderColor: currentHex }}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wide text-subtle uppercase">
              <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: currentOn ? currentHex : '#2c2870' }} />
              Preview {currentOn ? 'on' : 'off'}
            </span>
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-2xl text-ink" style={{ backgroundColor: currentHex }}>
              <CurrentIcon size={24} weight="bold" />
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
              aria-live="polite"
            >
              <h3 className="mt-6 text-3xl leading-9 font-bold tracking-tight">{current.name}</h3>
              <p className="mt-2 text-pretty text-base text-muted">{current.summary}</p>
              <div className="mt-8">
                <SettingPreview setting={current.key} on={currentOn} color={current.color} />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-subtle">Illustration only. Change this setting inside the game.</p>
            <button
              type="button"
              role="switch"
              aria-checked={!muted}
              onClick={() => setMuted(value => !value)}
              className="inline-flex items-center gap-3 rounded-2xl bg-well px-3 py-2 text-sm font-bold text-white transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-block-yellow"
            >
              <span aria-hidden="true" className={`size-2 rounded-full ${muted ? "bg-subtle" : "bg-block-green"}`} />
              Switch sounds {muted ? "off" : "on"}
            </button>
          </div>
        </div>

        <ul className="flex flex-col gap-2" aria-label="Game settings">
          {GAME_SETTINGS.map(item => {
            const active = item.key === selected;
            const Icon = ICONS[item.key];
            const hex = BLOCK_COLOR_HEX[item.color];
            const on = previews[item.key];
            return (
              <li key={item.key} className="relative flex items-center gap-2 rounded-2xl">
                {active ? (
                  <motion.span
                    layoutId={`${baseId}-indicator`}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl"
                    style={{ backgroundColor: hex, boxShadow: `0 6px 0 0 ${hex}99` }}
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 40 }}
                  />
                ) : null}

                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(item.key)}
                  className={`relative z-10 flex min-w-0 flex-1 items-center gap-4 rounded-2xl p-4 text-left transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-block-yellow ${
                    active ? 'text-ink' : 'text-white hover:bg-well'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-10 shrink-0 place-items-center rounded-xl ${active ? 'bg-ink text-white' : 'text-ink'}`}
                    style={active ? undefined : { backgroundColor: hex }}
                  >
                    <Icon size={20} weight="bold" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-bold">{item.name}</span>
                    <span className={`mt-0.5 block text-sm ${active ? 'text-ink/80' : 'text-muted'}`}>{item.summary}</span>
                  </span>
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`${item.name} preview`}
                  onClick={() => togglePreview(item.key)}
                  className="relative z-10 mr-3 inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-edge transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-block-yellow"
                  style={on ? { backgroundColor: active ? '#07061a' : hex } : undefined}
                >
                  <span
                    aria-hidden="true"
                    className="block size-5 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    style={{ translate: on ? '22px 0' : '2px 0' }}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-6 rounded-3xl border border-edge bg-well p-6 text-pretty text-base text-muted">{PLAY_YOUR_WAY.tutorial}</p>
    </section>
  );
}
