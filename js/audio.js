/* Tiny synth. No samples, so the prototype stays a single static folder. */
(function (root) {
  const bus = {
    ctx: null,
    muted: false,
    ensure() {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    },
    tone(freq, dur, type, gain) {
      if (this.muted) return;
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t);
      amp.gain.setValueAtTime(gain || 0.04, t);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(amp);
      amp.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    },
    play(name) {
      if (this.muted) return;
      if (name === "assign") this.tone(520, 0.07, "triangle", 0.03);
      else if (name === "deny") this.tone(140, 0.09, "square", 0.02);
      else if (name === "resolve") {
        this.tone(220, 0.12, "sine", 0.04);
        this.tone(330, 0.16, "sine", 0.02);
      } else if (name === "good") {
        this.tone(392, 0.12, "triangle", 0.04);
        this.tone(523, 0.18, "triangle", 0.03);
      } else if (name === "bad") {
        this.tone(196, 0.2, "sawtooth", 0.02);
        this.tone(130, 0.28, "sine", 0.03);
      } else if (name === "ui") this.tone(660, 0.04, "sine", 0.02);
    },
  };
  root.VERST_AUDIO = bus;
})(typeof self !== "undefined" ? self : this);
