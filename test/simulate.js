/* Balance probe. Honest greedy player: it cannot see hidden approaches. */
const E = require("../js/engine");
const C = require("../js/content");

function scoreSnap(s, dead) {
  if (!s) return -999;
  if (dead || s.warmth <= 0) return -500 + s.warmth;
  return s.warmth * 5 + s.grain * 3 + s.timber * 1.6 + s.trust * 2.4;
}

function legalTargets(run, card) {
  const def = E.cardDef(card.id);
  if (def.target === "hearth") return ["hearth"];
  return [0, 1, 2, 3];
}

function playPlan(run) {
  let guard = 0;
  while (run.phase === "plan" && guard < 12) {
    guard += 1;
    const base = E.knownTally(run);
    let best = null;
    for (let h = 0; h < run.hand.length; h++) {
      const card = run.hand[h];
      if (E.costOf(card) > run.ember) continue;
      legalTargets(run, card).forEach((target) => {
        const sim = E.clone(run);
        const res = E.assignCard(sim, h, target);
        if (!res.ok) return;
        const tally = E.knownTally(sim);
        let score = scoreSnap(tally.after, tally.dead);
        if (tally.unknown) score -= 6 * tally.unknown;
        if (!best || score > best.score) best = { score, h, target };
      });
    }
    if (!best || best.score < scoreSnap(base.after, base.dead) + 0.4) break;
    E.assignCard(run, best.h, best.target);
    if (run.canSwap) {
      let swapBest = null;
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          const sim = E.clone(run);
          E.swapSlots(sim, i, j);
          const tally = E.knownTally(sim);
          const score = scoreSnap(tally.after, tally.dead);
          if (!swapBest || score > swapBest.score) swapBest = { score, i, j };
        }
      }
      const now = scoreSnap(E.knownTally(run).after, false);
      if (swapBest && swapBest.score > now + 0.5) E.swapSlots(run, swapBest.i, swapBest.j);
    }
  }
}

function chooseFork(run) {
  const offers = run.forkOffers;
  let best = 0;
  let bestS = -1e9;
  offers.forEach((f, i) => {
    let s = 0;
    if (f.id === "stores") s = run.grain < 5 ? 12 : 4;
    if (f.id === "high") s = run.warmth < 9 ? 11 : 6;
    if (f.id === "village") s = run.grain < 6 ? 10 : 7;
    if (f.id === "game") s = run.timber < 3 ? 8 : 5;
    if (f.id === "shrine") s = run.trust < 3 ? 9 : 3;
    if (f.id === "bell") s = 6 + run.trust;
    if (s > bestS) {
      bestS = s;
      best = i;
    }
  });
  E.pickFork(run, best);
}

function chooseDraft(run) {
  let best = 0;
  let bestS = -1e9;
  run.offers.forEach((o, i) => {
    const sim = E.clone(run);
    E.pickDraft(sim, i);
    let s = sim.warmth * 4 + sim.grain * 3 + sim.timber * 1.5 + sim.trust * 2;
    s += sim.buildings.length * 4 + sim.villagers.length * 1.5;
    s += sim.deck.length;
    if (sim.phase === "victory") s += 80;
    if (sim.phase === "defeat") s -= 80;
    if (o.kind === "building" && o.id === "beacon" && run.trust >= 7) s += 15;
    if (o.kind === "building" && o.id === "shrine" && run.warmth <= 8) s += 8;
    if (o.kind === "cache" && o.cache === "grain" && run.grain <= E.mouths(run)) s += 8;
    if (s > bestS) {
      bestS = s;
      best = i;
    }
  });
  E.pickDraft(run, best);
}

function playRun(seed, kit) {
  const run = E.createRun({ seed, kit: kit || "post", tutorial: false, mutator: "white" });
  let guard = 0;
  while (run.phase !== "victory" && run.phase !== "defeat" && guard < 80) {
    guard += 1;
    if (run.phase === "fork") chooseFork(run);
    else if (run.phase === "plan") {
      playPlan(run);
      E.beginResolve(run);
      let steps = 0;
      while (run.phase === "resolve" && steps < 20) {
        E.advancePresentation(run);
        steps += 1;
      }
    } else if (run.phase === "draft") chooseDraft(run);
    else break;
  }
  return run;
}

function assertFinite(run, label) {
  ["warmth", "grain", "timber", "trust"].forEach((k) => {
    if (!Number.isFinite(run[k])) throw new Error(label + " bad " + k);
  });
  if (run.grain < 0 || run.timber < 0) throw new Error(label + " negative stock");
  if (run.warmth < 0 || run.warmth > run.warmthMax) throw new Error(label + " warmth " + run.warmth);
}

function checkForecast() {
  const run = E.createRun({ seed: 42, tutorial: true });
  run.slots.forEach((s) => {
    s.revealed = true;
    s.hidden = false;
  });
  E.assignCard(run, run.hand.findIndex((c) => c.id === "welcome"), 0);
  E.assignCard(run, run.hand.findIndex((c) => c.id === "fell"), 1);
  E.assignCard(run, run.hand.findIndex((c) => c.id === "kindle"), 2);
  const tally = E.knownTally(run);
  E.beginResolve(run);
  while (run.phase === "resolve") E.advancePresentation(run);
  const same =
    run.warmth === tally.after.warmth &&
    run.grain === tally.after.grain &&
    run.timber === tally.after.timber &&
    run.trust === tally.after.trust;
  if (!same) {
    console.log("FORECAST MISMATCH", tally.after, {
      warmth: run.warmth,
      grain: run.grain,
      timber: run.timber,
      trust: run.trust,
      phase: run.phase,
    });
    process.exitCode = 1;
  } else console.log("forecast matches resolve");
}

checkForecast();

const N = 40;
const results = [];
for (let i = 1; i <= N; i++) {
  const run = playRun(1000 + i, "post");
  assertFinite(run, "seed " + (1000 + i));
  results.push(run);
}
const wins = results.filter((r) => r.phase === "victory").length;
const nights = results.map((r) => r.night);
nights.sort((a, b) => a - b);
const avg = nights.reduce((s, n) => s + n, 0) / nights.length;
const causes = {};
results.forEach((r) => {
  const key = r.phase + ":" + (r.cause || "");
  causes[key] = (causes[key] || 0) + 1;
});
console.log("wins", wins + "/" + N, "median night", nights[Math.floor(N / 2)], "avg night", avg.toFixed(1));
console.log("causes", causes);
console.log(
  "sample",
  results.slice(0, 5).map((r) => ({
    phase: r.phase,
    cause: r.cause,
    night: r.night,
    w: r.warmth,
    g: r.grain,
    t: r.timber,
    tr: r.trust,
    buildings: r.buildings,
    villagers: r.villagers,
  }))
);
