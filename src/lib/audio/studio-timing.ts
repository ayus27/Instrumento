/** Shared clock: the first sixteenth is zero and a bar contains 16 steps. */
export function studioPosition(elapsedMs: number, bpm: number) {
  const tempo = Math.min(220, Math.max(40, bpm || 110));
  const tick = Math.floor(Math.max(0, elapsedMs) / (60000 / tempo / 4));
  return { tick, step: tick % 16 };
}

export function audibleTrack(track: { mute: boolean; solo: boolean }, tracks: { solo: boolean }[]) {
  return !track.mute && (!tracks.some((t) => t.solo) || track.solo);
}