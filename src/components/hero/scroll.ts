/*
 * The pinned hero's timeline, as fractions of its scroll length (800svh).
 * 3D poses, the explanation and the playback all read from here.
 */
export const smooth = (p: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

export const TO_CENTRE = [0.01, 0.115] as const;
export const TO_LEFT = [0.125, 0.195] as const;
/** Each dive goes into the screen, swaps the workflow at its middle and comes back out. */
const DIVES = [[0.375, 0.525], [0.675, 0.825]] as const;
/** Where each workflow's explanation starts to appear. */
const REVEALS = [0.17, 0.495, 0.795];
/** A resting point inside each chapter, for the workflow buttons. */
export const CHAPTER_STOPS = [0.28, 0.6, 0.9];

/** -1 while the headline is still up, then the workflow being explained. */
export const chapterAt = (p: number) => (p < TO_CENTRE[1] ? -1 : p < 0.45 ? 0 : p < 0.75 ? 1 : 2);

/** Position inside the current dive (0 to 1), or null between dives. */
function diveAt(p: number) {
  const dive = DIVES.find(([a, b]) => p > a && p < b);
  return dive ? (p - dive[0]) / (dive[1] - dive[0]) : null;
}

/** How far inside the screen the camera is, and which way it is travelling. */
export function zoomAt(p: number) {
  const t = diveAt(p);
  if (t === null) return { zoom: 0, entering: true };
  return t < 0.5 ? { zoom: smooth(t, 0, 0.45), entering: true } : { zoom: 1 - smooth(t, 0.55, 1), entering: false };
}

/** The blackout that hides the content swap while the screen fills the view. */
export function veilAt(p: number) {
  const t = diveAt(p);
  return t === null ? 0 : smooth(t, 0.36, 0.47) * (1 - smooth(t, 0.53, 0.64));
}

/** How far the explanation has been pulled into the screen. */
export function suckAt(p: number) {
  const t = diveAt(p);
  return t === null || t >= 0.5 ? 0 : smooth(t, 0, 0.38);
}

/** Opacity of the explanation's title (part 0) and its three lines (parts 1 to 3). */
export function copyAt(p: number, part: number) {
  const chapter = chapterAt(p);
  if (chapter < 0) return 0;
  const start = REVEALS[chapter] + part * 0.018;
  return smooth(p, start, start + 0.025) * (1 - suckAt(p));
}
