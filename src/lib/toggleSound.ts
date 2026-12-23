/**
 * Click sound for the settings switches. It plays the game's own placement sound
 * (public/audio/place.wav). "On" plays it at normal pitch and "off" a little lower.
 * Until that file has loaded, or if it cannot load, a short synthesized tone plays instead.
 * The AudioContext is created inside a click handler, which keeps browsers from blocking playback.
 * Any failure is silent, so the switch itself always works.
 */
const CLICK_URL = '/audio/place.wav';
const CLICK_VOLUME = 0.6;

let context: AudioContext | null = null;
let clickBuffer: AudioBuffer | null = null;
let loading = false;
let loadFailed = false;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  context ??= new Ctor();
  return context;
}

function loadClick(ctx: AudioContext): void {
  if (clickBuffer || loading || loadFailed) return;
  loading = true;
  fetch(CLICK_URL)
    .then(response => (response.ok ? response.arrayBuffer() : Promise.reject(new Error('click sound unavailable'))))
    .then(bytes => ctx.decodeAudioData(bytes))
    .then(buffer => {
      clickBuffer = buffer;
    })
    .catch(() => {
      // Keep the synthesized tone as the fallback, and do not retry on every click.
      loadFailed = true;
    })
    .finally(() => {
      loading = false;
    });
}

function playSample(ctx: AudioContext, buffer: AudioBuffer, on: boolean): void {
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = buffer;
  source.playbackRate.value = on ? 1 : 0.82;
  gain.gain.value = CLICK_VOLUME;
  source.connect(gain).connect(ctx.destination);
  source.start();
  source.onended = () => {
    source.disconnect();
    gain.disconnect();
  };
}

function playTone(ctx: AudioContext, on: boolean): void {
  const now = ctx.currentTime;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  const [from, to] = on ? [440, 880] : [880, 440];

  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(from, now);
  oscillator.frequency.exponentialRampToValueAtTime(to, now + 0.09);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.18);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
}

/** Plays the switch click. Does nothing when `muted` is true. */
export function playToggleSound(on: boolean, muted = false): void {
  if (muted) return;
  try {
    const ctx = getContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();
    loadClick(ctx);

    if (clickBuffer) playSample(ctx, clickBuffer, on);
    else playTone(ctx, on);
  } catch {
    // Audio is an extra: a failure must never affect the switch itself.
  }
}
