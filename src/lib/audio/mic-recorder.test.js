import { afterEach, describe, expect, it, vi } from "vitest";
import { MicRecorderEngine } from "./mic-recorder";

afterEach(() => vi.unstubAllGlobals());

function mockMic() {
  const stop = vi.fn();
  const stream = { getTracks: () => [{ stop: vi.fn() }] };
  vi.stubGlobal("navigator", { mediaDevices: { getUserMedia: async () => stream } });
  vi.stubGlobal("AudioContext", class {
    createAnalyser() { return { disconnect() {} }; }
    createMediaStreamSource() { return { connect() {}, disconnect() {} }; }
    close() { return Promise.resolve(); }
  });
  const constructed = [];
  vi.stubGlobal("MediaRecorder", class {
    static isTypeSupported(type) { return type === "audio/mp4"; }
    constructor(_stream, options) { constructed.push(options); this.state = "inactive"; }
    start() { this.state = "recording"; }
    stop() { stop(); this.state = "inactive"; }
  });
  return { stop, constructed };
}

describe("Studio microphone compatibility", () => {
  it("chooses MP4 on devices that do not support WebM", async () => {
    const { constructed } = mockMic();
    const mic = new MicRecorderEngine();
    expect(await mic.requestMic()).toBe(true);
    expect(mic.start()).toBe(true);
    expect(constructed).toEqual([{ mimeType: "audio/mp4" }]);
    mic.dispose();
  });
  it("does not stop an inactive recorder twice when leaving Studio", async () => {
    const { stop } = mockMic();
    const mic = new MicRecorderEngine();
    await mic.requestMic();
    mic.start();
    mic.dispose();
    mic.dispose();
    expect(stop).toHaveBeenCalledTimes(1);
  });
});
