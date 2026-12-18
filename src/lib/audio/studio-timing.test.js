import { describe, it, expect } from "vitest";
import { studioPosition, audibleTrack } from "./studio-timing";

describe("Studio shared transport", () => {
  it("starts every groove on the first beat with no delayed sixteenth", () => {
    expect(studioPosition(0, 120)).toEqual({ tick: 0, step: 0 });
    expect(studioPosition(125, 120)).toEqual({ tick: 1, step: 1 });
  });
  it("loops a sixteen-step groove and recovers the clock after delayed callbacks", () => {
    expect(studioPosition(2000, 120)).toEqual({ tick: 16, step: 0 });
    expect(studioPosition(2500, 120)).toEqual({ tick: 20, step: 4 });
  });
  it("mute overrides solo and solo excludes other tracks", () => {
    const tracks = [{ solo: false }, { solo: true }];
    expect(audibleTrack({ mute: true, solo: true }, tracks)).toBe(false);
    expect(audibleTrack({ mute: false, solo: false }, tracks)).toBe(false);
    expect(audibleTrack({ mute: false, solo: true }, tracks)).toBe(true);
    expect(audibleTrack({ mute: false, solo: false }, [{ solo: false }])).toBe(true);
  });
});