import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { AppearanceMenu } from "@/components/AppearanceMenu";
import { AccountMenu } from "@/components/AccountMenu";
import logo from "@/assets/instrumento-wordmark.png";

const GROUPS = [
  {
    label: "Play",
    items: [
      { to: "/piano", label: "Piano", detail: "Polyphonic & MIDI" },
      { to: "/guitar", label: "Guitar", detail: "Acoustic & Electric" },
      { to: "/drums", label: "Drums", detail: "7 Pads & Keys" },
      { to: "/ukulele", label: "Ukulele", detail: "Standard GCEA" },
    ],
  },
  {
    label: "Learn",
    items: [
      { to: "/practice", label: "Practice Suite", detail: "Lessons & Drills" },
      { to: "/chords", label: "Chords", detail: "Interactive Library" },
      { to: "/songs", label: "Songbook", detail: "Lyrics & Chords" },
    ],
  },
  {
    label: "Create",
    items: [
      { to: "/create", label: "Studio", detail: "Multi-track DAW" },
      { to: "/grooves", label: "Groove Generator", detail: "Step Sequencer" },
      { to: "/my-music", label: "My Music", detail: "Projects & Takes" },
      { to: "/jam", label: "Jam Mode", detail: "Backing Tracks" },
      { to: "/recordings", label: "Legacy Takes", detail: "Local Audio" },
    ],
  },
  {
    label: "Tools",
    items: [
      { to: "/tuners/guitar", label: "Guitar Tuner", detail: "Mic Pitch Detector" },
      { to: "/tuners/ukulele", label: "Ukulele Tuner", detail: "Mic Pitch Detector" },
      { to: "/tuners/drums", label: "Drum Tuner", detail: "Head Pitch & Cents" },
    ],
  },
];

function Logo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Instrumento — home"
      className="shrink-0 transition-opacity hover:opacity-80"
    >
      <img
        src={logo}
        alt="Instrumento"
        className="logo-mark h-6 w-auto sm:h-8"
        width={481}
        height={160}
      />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);

  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape" || (event.type === "pointerdown" && !event.target.closest("header"))) {
        setOpen(false);
        setOpenGroup(null);
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header
      className="site-header sticky top-0 z-40 bg-background px-3 pt-3 sm:px-5"
    >
      <div className="pill mx-auto grid w-full max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-2 bg-page px-3 py-2 sm:gap-3 sm:px-5">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden min-w-0 items-center justify-center gap-1 lg:flex">
          {GROUPS.map((group) => {
            const groupActive = group.items.some((i) => isActive(i.to));
            return (
              <div key={group.label} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}
                  onMouseEnter={() => setOpenGroup(group.label)}
                  aria-expanded={openGroup === group.label}
                  className={`flex min-h-11 items-center gap-1 rounded-full px-4 py-1.5 text-sm transition-colors hover:bg-lime hover:text-[color:var(--on-lime)] ${groupActive ? "bg-lime text-[color:var(--on-lime)]" : "text-foreground"}`}
                >
                  {group.label}
                  <ChevronDown className="h-3 w-3" aria-hidden />
                </button>
                {openGroup === group.label && (
                  <div
                    onMouseLeave={() => setOpenGroup(null)}
                    className="absolute left-0 top-full z-50 mt-2 w-56 rounded-[24px] border-[1.5px] border-ink p-2"
                    style={{ backgroundColor: "var(--popover)" }}
                  >
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-lime hover:text-[color:var(--on-lime)]"
                        activeProps={{ className: "bg-lime text-[color:var(--on-lime)]" }}
                      >
                        <div className="font-medium">{item.label}</div>
                        {item.detail && (
                          <div className="mt-0.5 text-[11px] text-muted-foreground">
                            {item.detail}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}

              </div>
            );
          })}
        </nav>
        <div className="lg:hidden" />

        <div className="flex shrink-0 items-center gap-1.5 justify-self-end sm:gap-2">
          <AppearanceMenu />
          <AccountMenu />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="pill grid h-11 w-11 place-items-center bg-canvas lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}

          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-[24px] border-[1.5px] border-ink bg-page max-h-[70vh] overflow-y-auto px-4 pb-5 lg:hidden">
          {GROUPS.map((group) => (
            <div key={group.label} className="mt-4">
              <p className="label-mono text-muted-foreground">{group.label}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="pill bg-canvas px-4 py-2.5 text-sm"
                    activeProps={{ className: "bg-lime text-[color:var(--on-lime)]" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

            </div>
          ))}
        </div>
      )}
    </header>
  );
}
