import type { ReactNode } from "react";
import type { InstrumentStatus } from "@/hooks/useInstrument";
import { controlButtonClass } from "./ControlBar";

type Props = {
  title: string;
  subtitle: string;
  status: InstrumentStatus;
  error: string | null;
  onEnable: () => void;
  children: ReactNode;
  controls?: ReactNode;
  legend?: ReactNode;
};

export function InstrumentShell({
  title,
  subtitle,
  status,
  error,
  onEnable,
  children,
  controls,
  legend,
}: Props) {
  return (
    <div className="instrument-page mx-auto w-full max-w-6xl px-4 py-6 sm:px-5 sm:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-4">
        <div className="min-w-0">
          <h1 className="text-4xl font-medium tracking-[-0.02em] sm:text-5xl">{title}</h1>
          <p className="label-mono mt-1">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="label-mono" aria-live="polite">
            {status === "ready"
              ? "Audio ready"
              : status === "loading"
                ? "Loading instrument…"
                : status === "error"
                  ? "Audio unavailable"
                  : "Audio idle"}
          </span>
          {status !== "ready" && (
            <button type="button" className={controlButtonClass} onClick={onEnable}>
              Enable audio
            </button>
          )}
        </div>
      </header>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-[24px] border-[1.5px] border-ink p-3 text-sm"
          style={{ borderColor: "var(--destructive)", color: "var(--destructive)" }}
        >
          {error} — click “Enable audio” to retry.
        </p>
      )}

      <div className="mt-6 space-y-6">
        {controls}
        <div className="instrument-surface rounded-[24px] border-[1.5px] border-ink bg-page p-3 sm:p-5">{children}</div>
        {legend}
      </div>
    </div>
  );
}
