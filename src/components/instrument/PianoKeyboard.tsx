import { isSharp, midiToName } from "@/lib/audio/notes";

type Props = {
  startMidi: number;
  keyCount: number;
  active: string[];
  keyLabels: Record<string, string>;
  onNoteOn: (note: string) => void;
  onNoteOff: (note: string) => void;
  /** Practice mode only: keys the learner is being asked to play. */
  targets?: string[];
};

export function PianoKeyboard({
  startMidi,
  keyCount,
  active,
  keyLabels = {},
  onNoteOn,
  onNoteOff,
  targets = [],
}: Props) {
  const midis = Array.from({ length: keyCount }, (_, i) => startMidi + i);
  const whites = midis.filter((m) => !isSharp(m));
  const whiteWidth = 100 / whites.length;


  return (
    <div className="piano-frame">
    <div className="piano-keyboard relative w-full select-none" role="group" aria-label="Piano keys">
      {whites.map((midi, index) => {
        const note = midiToName(midi);
        const on = active.includes(note);
        const target = targets.includes(note);
        return (
          <button
            key={note}
            type="button"
            aria-label={`Play ${note}`}
            aria-pressed={on}
            data-target={target || undefined}
            className="piano-key piano-key-white absolute top-0 flex h-full flex-col justify-end pb-3 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-signal"
            style={{
              left: `${index * whiteWidth}%`,
              width: `${whiteWidth}%`,
            }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              onNoteOn(note);
            }}
            onPointerUp={() => onNoteOff(note)}
            onPointerCancel={() => onNoteOff(note)}
            onPointerLeave={() => onNoteOff(note)}
          >
            <span className="piano-key-label text-center text-xs">{keyLabels[note] ?? ""}</span>
            <span className="mt-1 text-center text-[10px] opacity-60">{note}</span>
          </button>
        );
      })}


      {midis
        .filter((m) => isSharp(m))
        .map((midi) => {
          const note = midiToName(midi);
          const on = active.includes(note);
          const target = targets.includes(note);
          const whiteBefore = whites.filter((w) => w < midi).length;
          return (
            <button
              key={note}
              type="button"
              aria-label={`Play ${note}`}
              aria-pressed={on}
              data-target={target || undefined}
              className="piano-key piano-key-black absolute top-0 z-10 flex h-[62%] flex-col justify-end pb-2 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-signal"
              style={{
                left: `calc(${whiteBefore * whiteWidth}% - ${whiteWidth * 0.25}%)`,
                width: `${whiteWidth * 0.5}%`,
              }}

              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                onNoteOn(note);
              }}
              onPointerUp={() => onNoteOff(note)}
              onPointerCancel={() => onNoteOff(note)}
              onPointerLeave={() => onNoteOff(note)}
            >
              <span className="piano-key-label text-center text-[10px]">
                {keyLabels[note] ?? ""}
              </span>
            </button>
          );
        })}
    </div>
    </div>
  );
}
