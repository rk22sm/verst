/* VERST — rules. No DOM. Safe to require() from the balance sim. */
(function (root, factory) {
  const api = factory(root.VERST_CONTENT || require("./content"));
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.VERST_ENGINE = api;
})(typeof self !== "undefined" ? self : this, function (C) {
  const { BALANCE: B, CARDS, BUILDINGS, VILLAGERS, KITS, APPROACHES, FORKS } = C;

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function rand(run) {
    let a = run.rng.s | 0;
    a = (a + 0x6d2b79f5) | 0;
    run.rng.s = a;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function shuffle(arr, run) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand(run) * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function hasV(run, id) {
    return run.villagers.indexOf(id) !== -1;
  }
  function hasB(run, id) {
    return run.buildings.indexOf(id) !== -1;
  }

  function cardDef(id) {
    return CARDS[id];
  }

  function costOf(card) {
    return cardDef(card.id).cost;
  }

  function makeCard(run, id) {
    run.nextUid += 1;
    return { uid: run.nextUid, id, level: 0, locked: false };
  }

  function allCards(run) {
    const list = run.deck.concat(run.discard, run.hand);
    run.slots.forEach((s) => list.push.apply(list, s.cards));
    list.push.apply(list, run.hearth);
    return list;
  }

  function countCard(run, id) {
    return allCards(run).filter((c) => c.id === id).length;
  }

  function clampTrust(n) {
    return Math.max(-3, Math.min(12, n));
  }

  function mouths(run) {
    return B.mouths + run.villagers.length;
  }

  function emberMax(run) {
    return B.ember + (hasB(run, "brazier") ? 1 : 0) + (hasV(run, "exile") ? 1 : 0);
  }

  function emptyDelta() {
    return { warmth: 0, grain: 0, timber: 0, trust: 0 };
  }

  function pullState(run) {
    return {
      warmth: run.warmth,
      warmthMax: run.warmthMax,
      grain: run.grain,
      timber: run.timber,
      trust: run.trust,
      wellFed: run.wellFed,
      flags: { bell: false, bellRoad: false, smith: false },
      pendingVillager: null,
    };
  }

  function gainTrust(state, run, n) {
    if (n > 0 && hasV(run, "exile")) n = Math.max(0, n - 1);
    state.trust = clampTrust(state.trust + n);
    return n;
  }

  function spendTimber(state, run) {
    if (hasV(run, "smith") && !state.flags.smith) {
      state.flags.smith = true;
      return true;
    }
    if (state.timber > 0) {
      state.timber -= 1;
      return true;
    }
    return false;
  }

  function line(en, ru) {
    return { en, ru };
  }

  function approachStartHarm(state, run, approach) {
    let harm = approach.harm;
    if (approach.family === "storm") harm += run.mods.stormHarm;
    if (approach.family === "beast") {
      harm += run.mods.beastHarm;
      if (hasV(run, "hunter")) harm -= 1;
      if (hasB(run, "palisade")) harm -= 1;
    }
    if (approach.family === "blight" && hasV(run, "herbalist")) harm -= 2;
    if (approach.special === "unfire" && state.warmth < 6) harm += 3;
    const hymn = hymnCut(run);
    if (hymn) harm -= hymn;
    return Math.max(0, harm);
  }

  function hymnCard(run) {
    return run.hearth.find((c) => c.id === "hymn") || null;
  }

  function hymnCut(run) {
    const c = hymnCard(run);
    if (!c) return 0;
    return c.level > 0 ? 2 : 1;
  }

  function applyCard(state, run, approach, card, alone, lines, notes) {
    const up = card.level > 0;
    const fam = approach.family;
    const tags = approach.tags || [];
    const is = (f) => fam === f || tags.indexOf(f) !== -1;
    const name = cardDef(card.id).name;

    function say(en, ru) {
      lines.push(line(en, ru));
    }

    if (card.id === "ward") {
      const n = (up ? 4 : 3) + (hasV(run, "mason") ? 1 : 0);
      state.harm = Math.max(0, state.harm - n);
      notes.push("ward");
      say(
        name.en + " cuts " + n + " harm.",
        name.ru + " снимает " + n + " вреда."
      );
      return;
    }

    if (card.id === "kindle") {
      let heal = up ? 3 : 2;
      const spent = spendTimber(state, run);
      if (spent) {
        heal += up ? 3 : 2;
        if (is("storm")) state.harm = Math.max(0, state.harm - (up ? 5 : 4));
      } else if (is("storm")) {
        state.harm = Math.max(0, state.harm - 1);
      }
      state.warmth += heal;
      notes.push("kindle");
      say(
        spent
          ? "The cage takes a log. +" + heal + " warmth."
          : "A small breath of fire. +" + heal + " warmth. No timber.",
        spent
          ? "Клетка берёт полено. +" + heal + " тепла."
          : "Слабый вздох огня. +" + heal + " тепла. Древесины нет."
      );
      return;
    }

    if (card.id === "welcome") {
      if (approach.id === "star") {
        state.harm = 0;
        const t = gainTrust(state, run, up ? 3 : 2);
        state.grain += 1;
        state.warmth += 1;
        notes.push("welcome");
        say(
          "You greet the star. It pays in grain and quiet. +" + t + " trust.",
          "Вы встречаете звезду. Она платит зерном и тишиной. +" + t + " доверия."
        );
        return;
      }
      if (fam === "folk") {
        state.harm = 0;
        const grain = (up ? 3 : 2) + run.mods.welcomeGrain;
        state.grain += grain;
        let trust = 1;
        if (hasV(run, "cantor")) trust += 1;
        if (hasB(run, "bell") && !state.flags.bell) {
          state.flags.bell = true;
          trust += 1;
        }
        if (run.mods.bellRoad && !state.flags.bellRoad) {
          state.flags.bellRoad = true;
          trust += 1;
        }
        const got = gainTrust(state, run, trust);
        notes.push("welcome");
        say(
          "The door opens. +" + grain + " grain, +" + got + " trust.",
          "Дверь открыта. +" + grain + " зерна, +" + got + " доверия."
        );
        if (
          !run.dry &&
          !state.pendingVillager &&
          run.villagers.length < B.villagerCap &&
          rand(run) < B.welcomeChance
        ) {
          const pool = Object.keys(VILLAGERS).filter((id) => !hasV(run, id));
          if (pool.length) {
            state.pendingVillager = pool[Math.floor(rand(run) * pool.length)];
            say(
              "Someone asks to stay the winter.",
              "Кто-то просит остаться на зиму."
            );
          }
        }
        return;
      }
      if (fam === "trade" || tags.indexOf("trade") !== -1) {
        state.harm = 0;
        state.grain += 1;
        state.timber += up ? 2 : 1;
        const got = gainTrust(state, run, 1);
        notes.push("welcome");
        say(
          "You host the trader. +1 grain, timber, +" + got + " trust.",
          "Вы принимаете торговца. +1 зерна, древесина, +" + got + " доверия."
        );
        return;
      }
      if (fam === "beast") {
        state.harm += 1;
        gainTrust(state, run, -1);
        notes.push("fizzle");
        say(
          "They are not guests. The yard pays for the mistake.",
          "Это не гости. Двор платит за ошибку."
        );
        return;
      }
      if (fam === "blight") {
        state.harm += 2;
        notes.push("fizzle");
        say(
          "You opened the door to the sickness.",
          "Вы открыли дверь болезни."
        );
        return;
      }
      notes.push("fizzle");
      say("Hospitality finds nothing to hold.", "Гостеприимству не за что ухватиться.");
      return;
    }

    if (card.id === "fell") {
      if (fam === "beast") {
        state.harm = 0;
        state.grain += 1 + (hasB(run, "smokehouse") ? 1 : 0);
        state.timber += (up ? 3 : 2) + run.mods.fellTimber;
        notes.push("fell");
        say("The beast is down. The pile and the pot both gain.", "Зверь лежит. Поленница и котёл в прибытке.");
        return;
      }
      if (fam === "folk") {
        state.harm = 0;
        state.grain += (approach.special === "rich" ? 3 : 2);
        gainTrust(state, run, -2);
        notes.push("fell");
        say(
          "The yard goes quiet in the wrong way. −2 trust.",
          "Во дворе тишина не того рода. −2 доверия."
        );
        return;
      }
      if (fam === "trade") {
        state.harm = 0;
        state.timber += 2 + run.mods.fellTimber;
        gainTrust(state, run, -1);
        notes.push("fell");
        say("You rob the cart. The mile hears about it.", "Вы грабите телегу. Верста об этом узнает.");
        return;
      }
      if (fam === "blight") {
        state.harm = Math.max(0, state.harm - (up ? 3 : 2));
        notes.push("fell");
        say("You burn what you can reach of it.", "Вы сжигаете то, до чего достаёте.");
        return;
      }
      notes.push("fizzle");
      say("There is nothing here to fell.", "Здесь некого валить.");
      return;
    }

    if (card.id === "bargain") {
      if (fam === "trade" || tags.indexOf("trade") !== -1) {
        state.harm = 0;
        if (state.grain >= 2) {
          state.grain -= 2;
          state.timber += up ? 3 : 2;
          const got = gainTrust(state, run, 1);
          notes.push("bargain");
          say(
            "Fair trade. −2 grain, timber in return, +" + got + " trust.",
            "Честный торг. −2 зерна, древесина в ответ, +" + got + " доверия."
          );
        } else {
          gainTrust(state, run, -1);
          state.grain += up ? 4 : 3;
          notes.push("bargain");
          say(
            "You buy on credit. −1 trust, grain in the sack.",
            "Берёте в долг. −1 доверия, зерно в мешке."
          );
        }
        return;
      }
      if (fam === "folk") {
        state.harm = Math.max(0, state.harm - 2);
        state.grain += 1;
        notes.push("bargain");
        say("A small deal at the door. Harm eases, +1 grain.", "Малая сделка у двери. Вред тише, +1 зерна.");
        return;
      }
      if (fam === "beast") {
        if (spendTimber(state, run)) {
          state.harm = Math.max(0, state.harm - (up ? 3 : 2));
          notes.push("bargain");
          say("You throw wood and buy a little distance.", "Бросаете дрова и покупаете немного расстояния.");
        } else {
          notes.push("fizzle");
          say("Nothing to throw. The bargain fails.", "Нечем бросить. Сделка срывается.");
        }
        return;
      }
      notes.push("fizzle");
      say("No one here is selling.", "Здесь никто не торгует.");
      return;
    }

    if (card.id === "vigil") {
      if (alone) {
        state.harm = Math.max(0, state.harm - (up ? 4 : 2));
        state.warmth += 1;
        notes.push("vigil");
        say(
          up ? "A hard vigil. Harm cut deep, +1 warmth." : "You keep the watch alone. Harm −2, +1 warmth.",
          up ? "Жёсткий дозор. Вред срезан глубоко, +1 тепла." : "Дозор в одиночку. Вред −2, +1 тепла."
        );
      } else {
        state.warmth += 1;
        notes.push("vigil");
        say(
          "Too many hands. The vigil only warms you. +1 warmth.",
          "Слишком много рук. Дозор только греет. +1 тепла."
        );
      }
      return;
    }

    if (card.id === "snare") {
      if (fam === "beast") {
        state.harm = 0;
        state.timber += 1;
        if (up) state.grain += 1;
        if (hasB(run, "smokehouse")) state.grain += 1;
        notes.push("fell");
        say("The wire takes the beast.", "Проволока берёт зверя.");
        return;
      }
      notes.push("fizzle");
      say("The snare closes on nothing.", "Силок захлопывается впустую.");
      return;
    }

    if (card.id === "broth") {
      if (state.grain <= 0) {
        notes.push("fizzle");
        say("The pot is empty.", "Котёл пуст.");
        return;
      }
      state.grain -= 1;
      state.warmth += up ? 4 : 3;
      if (fam === "folk") {
        state.harm = 0;
        const got = gainTrust(state, run, 1);
        notes.push("welcome");
        say(
          "Broth at the door. Harm ends, +" + got + " trust.",
          "Похлёбка у двери. Вреду конец, +" + got + " доверия."
        );
      } else {
        notes.push("broth");
        say("Grain becomes heat.", "Зерно становится теплом.");
      }
      return;
    }

    if (card.id === "lantern") {
      if (is("storm") || is("omen")) state.harm = Math.max(0, state.harm - (up ? 5 : 3));
      else state.harm = Math.max(0, state.harm - 1);
      notes.push("lantern");
      say("The lantern names the dark and pushes it back.", "Фонарь называет тьму и отжимает её.");
      return;
    }

    if (card.id === "ironwood") {
      state.timber += up ? 3 : 2;
      if (is("beast") || is("storm")) state.harm = Math.max(0, state.harm - (up ? 3 : 2));
      notes.push("ironwood");
      say("Ironwood on the pile, and a little courage.", "Железняк в поленницу и немного храбрости.");
      return;
    }

    if (card.id === "pact") {
      state.warmth += up ? 6 : 5;
      gainTrust(state, run, up ? -1 : -2);
      if (fam === "omen") state.harm = 0;
      notes.push("pact");
      say("You buy heat with your name on the road.", "Покупаете тепло своим именем на дороге.");
      return;
    }

    if (card.id === "bowl") {
      if (fam === "folk") {
        state.harm = 0;
        const got = gainTrust(state, run, up ? 3 : 2);
        state.wellFed += up ? 2 : 1;
        notes.push("welcome");
        say(
          "The bowl goes around. +" + got + " trust. Dawn will ask less grain.",
          "Миска идёт по кругу. +" + got + " доверия. Рассвет спросит меньше зерна."
        );
      } else {
        state.warmth += 1;
        state.harm = Math.max(0, state.harm - 1);
        notes.push("bowl");
        say("Leftovers. +1 warmth, harm −1.", "Остатки. +1 тепла, вред −1.");
      }
      return;
    }
  }

  function applyIgnore(state, approach, lines, notes) {
    const ig = approach.ignore || {};
    if (ig.grain) state.grain = Math.max(0, state.grain + ig.grain);
    if (ig.timber) state.timber = Math.max(0, state.timber + ig.timber);
    if (ig.trust) state.trust = clampTrust(state.trust + ig.trust);
    notes.push("ignore");
    if (approach.harm <= 0 && !ig.grain && !ig.trust && !ig.timber) {
      lines.push(line("They pass the post ungreeted.", "Они проходят столб без привета."));
    } else {
      lines.push(line("No one meets them.", "Их никто не встречает."));
    }
  }

  function finalizeWarmth(state) {
    state.warmth = Math.max(0, Math.min(state.warmthMax, state.warmth));
    state.grain = Math.max(0, state.grain);
    state.timber = Math.max(0, state.timber);
    state.trust = clampTrust(state.trust);
  }

  function resolveSlots(run) {
    const state = pullState(run);
    const frames = [];
    if (hymnCard(run)) {
      const got = gainTrust(state, run, 1);
      frames.push({
        kind: "hymn",
        lines: [
          line(
            "The hymn crosses the yard. Every approach loses harm. +" + got + " trust.",
            "Гимн идёт через двор. Каждый подход теряет вред. +" + got + " доверия."
          ),
        ],
        snap: snapOf(state),
      });
    }
    const rumorUp = run.hearth.find((c) => c.id === "rumor" && c.level > 0);
    if (rumorUp) {
      gainTrust(state, run, 1);
      frames.push({
        kind: "hymn",
        lines: [line("The upgraded rumor comes back as trust. +1.", "Усиленный слух возвращается доверием. +1.")],
        snap: snapOf(state),
      });
    }
    let stopped = false;
    for (let i = 0; i < run.slots.length; i++) {
      const slot = run.slots[i];
      const approach = C.approachById(slot.approachId);
      state.harm = approachStartHarm(state, run, approach);
      const lines = [];
      const notes = [];
      const beforeSurge = approach.special === "unfire" && state.warmth < 6;
      if (beforeSurge) {
        lines.push(
          line(
            "The Unfire surges — the hearth was already low.",
            "Неогонь вспыхивает — очаг и так был низок."
          )
        );
      }
      if (!slot.cards.length) applyIgnore(state, approach, lines, notes);
      else {
        slot.cards.forEach((card) => {
          applyCard(state, run, approach, card, slot.cards.length === 1, lines, notes);
        });
      }
      state.harm = Math.max(0, state.harm);
      state.warmth = Math.min(state.warmthMax, Math.max(0, state.warmth));
      if (state.harm > 0) {
        state.warmth -= state.harm;
        lines.push(
          line(
            approach.name.en + " takes " + state.harm + " warmth.",
            approach.name.ru + " забирает " + state.harm + " тепла."
          )
        );
      } else {
        lines.push(
          line(
            approach.name.en + " is met. No warmth lost.",
            approach.name.ru + " встречен. Тепло цело."
          )
        );
      }
      finalizeWarmth(state);
      frames.push({
        kind: "slot",
        index: i,
        approachId: approach.id,
        notes: notes.slice(),
        lines,
        cards: slot.cards.map((c) => ({ id: c.id, level: c.level })),
        harm: state.harm,
        snap: snapOf(state),
        pendingVillager: state.pendingVillager,
      });
      if (state.warmth <= 0) {
        stopped = true;
        frames.push({
          kind: "death",
          lines: [
            line(
              "The fire drops before the night is finished.",
              "Огонь падает, не дожив до конца ночи."
            ),
          ],
          snap: snapOf(state),
          cause: "night",
        });
        break;
      }
    }
    return { state, frames, stopped };
  }

  function applyDawn(run, state, frames) {
    const lines = [];
    if (hasB(run, "granary")) {
      state.grain += 1;
      lines.push(line("The granary yields 1 grain.", "Амбар отдаёт 1 зерна."));
    }
    if (hasV(run, "miller")) {
      state.grain += 1;
      lines.push(line("The miller finds another sack.", "Мельник находит ещё мешок."));
    }
    if (hasB(run, "shrine")) {
      if (state.grain > 0) {
        state.grain -= 1;
        lines.push(line("The shrine takes 1 grain. The cold takes nothing.", "Святилище берёт 1 зерна. Холод не берёт ничего."));
      } else {
        state.warmth -= B.cold;
        lines.push(line("The shrine has no grain. The cold takes 1 warmth.", "Святилищу нечего есть. Холод забирает 1 тепла."));
      }
    } else {
      state.warmth -= B.cold + (run.mods.extraCold || 0);
      lines.push(line("Dawn cold takes " + (B.cold + (run.mods.extraCold || 0)) + " warmth.", "Рассветный холод забирает " + (B.cold + (run.mods.extraCold || 0)) + " тепла."));
    }
    finalizeWarmth(state);
    if (state.warmth <= 0) {
      frames.push({
        kind: "death",
        lines: lines.concat([line("Morning finds a black cage.", "Утро находит чёрную клетку.")]),
        snap: snapOf(state),
        cause: "dawn",
      });
      return { dead: true };
    }
    const need = Math.max(0, mouths(run) - state.wellFed);
    state.wellFed = 0;
    if (state.grain >= need) {
      state.grain -= need;
      lines.push(line("The post eats " + need + " grain.", "Столб съедает " + need + " зерна."));
    } else {
      const deficit = need - state.grain;
      state.grain = 0;
      state.warmth -= deficit * B.starve;
      lines.push(
        line(
          "Short by " + deficit + ". Hunger takes " + deficit * B.starve + " warmth.",
          "Не хватает " + deficit + ". Голод забирает " + deficit * B.starve + " тепла."
        )
      );
      if (deficit >= 1 && run.villagers.length && state.trust < 3) {
        const left = run.villagers[run.villagers.length - 1];
        run.villagers = run.villagers.slice(0, -1);
        lines.push(
          line(
            VILLAGERS[left].name.en + " leaves at first light.",
            VILLAGERS[left].name.ru + " уходит на рассвете."
          )
        );
      }
    }
    finalizeWarmth(state);
    if (state.warmth <= 0) {
      frames.push({
        kind: "death",
        lines: lines.concat([line("Hunger finishes the fire.", "Голод доканчивает огонь.")]),
        snap: snapOf(state),
        cause: "hunger",
      });
      return { dead: true };
    }
    const beacon = hasB(run, "beacon") && state.trust >= B.beaconTrust;
    const survived = run.night >= B.nights;
    if (beacon || survived) {
      frames.push({
        kind: "victory",
        lines: lines.concat([
          beacon && survived
            ? line("The caravan sees the mile, and the twelfth dawn holds.", "Караван видит версту, и двенадцатый рассвет держится.")
            : beacon
              ? line("Trust lights the beacon. The caravan turns toward you.", "Доверие зажигает маяк. Караван сворачивает к вам.")
              : line("The twelfth dawn. The cage is still lit.", "Двенадцатый рассвет. Клетка всё ещё горит."),
        ]),
        snap: snapOf(state),
        cause: beacon && survived ? "both" : beacon ? "beacon" : "survive",
      });
      return { win: true };
    }
    frames.push({ kind: "dawn", lines, snap: snapOf(state) });
    return { dead: false, win: false };
  }

  function snapOf(state) {
    return {
      warmth: state.warmth,
      warmthMax: state.warmthMax,
      grain: state.grain,
      timber: state.timber,
      trust: state.trust,
    };
  }

  function discardAssigned(run) {
    run.slots.forEach((s) => {
      s.cards.forEach((c) => {
        c.locked = false;
        run.discard.push(c);
      });
      s.cards = [];
    });
    run.hearth.forEach((c) => {
      c.locked = false;
      run.discard.push(c);
    });
    run.hearth = [];
    run.hand.forEach((c) => run.discard.push(c));
    run.hand = [];
  }

  function offerCard(run) {
    const ids = Object.keys(CARDS).filter((id) => countCard(run, id) < CARDS[id].copies);
    if (!ids.length) return null;
    return { kind: "card", cardId: ids[Math.floor(rand(run) * ids.length)] };
  }

  function offerUpgrade(run) {
    const cards = allCards(run).filter((c) => c.level < 1);
    if (!cards.length) return null;
    const card = cards[Math.floor(rand(run) * cards.length)];
    return { kind: "upgrade", uid: card.uid, cardId: card.id };
  }

  function offerBuilding(run) {
    const ids = Object.keys(BUILDINGS).filter((id) => !hasB(run, id));
    if (!ids.length) return null;
    return { kind: "building", id: ids[Math.floor(rand(run) * ids.length)] };
  }

  function offerVillager(run) {
    if (run.villagers.length >= B.villagerCap) return null;
    const ids = Object.keys(VILLAGERS).filter((id) => !hasV(run, id));
    if (!ids.length) return null;
    return { kind: "villager", id: ids[Math.floor(rand(run) * ids.length)] };
  }

  function offerCache(run) {
    const roll = rand(run);
    if (roll < 0.4) return { kind: "cache", cache: "grain", grain: 4, timber: 0, warmth: 0 };
    if (roll < 0.7) return { kind: "cache", cache: "timber", grain: 0, timber: 3, warmth: 0 };
    return { kind: "cache", cache: "warmth", grain: 0, timber: 0, warmth: 4 };
  }

  function makeOffers(run) {
    const offers = [];
    const seen = {};
    function push(o) {
      if (!o) return;
      const key = o.kind + ":" + (o.cardId || o.id || o.uid || o.cache);
      if (seen[key]) return;
      seen[key] = true;
      offers.push(o);
    }
    if (run.pendingVillager && run.villagers.length < B.villagerCap && !hasV(run, run.pendingVillager)) {
      push({ kind: "villager", id: run.pendingVillager, asked: true });
    }
    let guard = 0;
    while (offers.length < 3 && guard < 30) {
      guard += 1;
      const r = rand(run);
      let o = null;
      if (r < 0.46) o = offerCard(run);
      else if (r < 0.64) o = offerUpgrade(run) || offerCard(run);
      else if (r < 0.82) o = offerBuilding(run) || offerCard(run);
      else if (r < 0.93) o = offerCache(run);
      else o = offerVillager(run) || offerCache(run);
      push(o || offerCache(run));
    }
    while (offers.length < 3) push(offerCache(run));
    return offers.slice(0, 3);
  }

  function applyOffer(run, offer) {
    if (!offer) return;
    if (offer.kind === "card") {
      run.deck.push(makeCard(run, offer.cardId));
      run.codex.push("c:" + offer.cardId);
    } else if (offer.kind === "upgrade") {
      const card = allCards(run).find((c) => c.uid === offer.uid);
      if (card) card.level = 1;
    } else if (offer.kind === "building") {
      if (!hasB(run, offer.id)) run.buildings.push(offer.id);
      if (offer.id === "brazier") {
        run.warmthMax = Math.max(8, run.warmthMax - 2);
        run.warmth = Math.min(run.warmth, run.warmthMax);
      }
      run.codex.push("b:" + offer.id);
    } else if (offer.kind === "villager") {
      if (!hasV(run, offer.id) && run.villagers.length < B.villagerCap) {
        run.villagers.push(offer.id);
        run.codex.push("v:" + offer.id);
      }
    } else if (offer.kind === "cache") {
      run.grain += offer.grain || 0;
      run.timber += offer.timber || 0;
      run.warmth = Math.min(run.warmthMax, run.warmth + (offer.warmth || 0));
    }
    run.pendingVillager = null;
  }

  function writeState(run, state) {
    run.warmth = state.warmth;
    run.warmthMax = state.warmthMax;
    run.grain = state.grain;
    run.timber = state.timber;
    run.trust = state.trust;
    run.wellFed = state.wellFed;
    run.pendingVillager = state.pendingVillager;
  }

  function noteStats(run, frames) {
    frames.forEach((f) => {
      if (f.kind !== "slot") return;
      if (f.notes.indexOf("welcome") !== -1) run.stats.welcomed += 1;
      if (f.notes.indexOf("fell") !== -1) run.stats.felled += 1;
      if (f.notes.indexOf("ignore") !== -1) run.stats.ignored += 1;
    });
    run.stats.bestWarmth = Math.min(run.stats.bestWarmth, run.warmth);
  }

  function beginResolve(run) {
    if (run.phase !== "plan") return { ok: false };
    const sim = clone(run);
    sim.codex = run.codex.slice();
    const resolved = resolveSlots(sim);
    discardAssigned(sim);
    let outcome = { dead: false, win: false };
    if (!resolved.stopped) outcome = applyDawn(sim, resolved.state, resolved.frames);
    else writeState(sim, resolved.state);
    if (!resolved.stopped && !outcome.dead) writeState(sim, resolved.state);
    if (resolved.stopped || outcome.dead) {
      const death = resolved.frames.filter((f) => f.kind === "death").pop();
      sim.phase = "defeat";
      sim.cause = death ? death.cause : "night";
    } else if (outcome.win) {
      const win = resolved.frames.filter((f) => f.kind === "victory").pop();
      sim.phase = "victory";
      sim.cause = win.cause;
    } else {
      sim.phase = "draft";
      sim.offers = makeOffers(sim);
    }
    sim.stats.bestWarmth = Math.min(sim.stats.bestWarmth, sim.warmth);
    noteStats(sim, resolved.frames);
    if (sim.trust > sim.stats.trustPeak) sim.stats.trustPeak = sim.trust;
    sim.presentation = { frames: resolved.frames, cursor: 0 };
    sim.canSwap = false;
    sim.selected = null;
    const frames = resolved.frames;
    const presentation = { frames, cursor: 0 };
    Object.keys(run).forEach((k) => delete run[k]);
    Object.assign(run, sim);
    run.presentation = presentation;
    run.phase = "resolve";
    run.resolvedPhase = sim.phase;
    return { ok: true };
  }

  function advancePresentation(run) {
    if (run.phase !== "resolve" || !run.presentation) return;
    run.presentation.cursor += 1;
    if (run.presentation.cursor >= run.presentation.frames.length) finishPresentation(run);
  }

  function finishPresentation(run) {
    if (run.phase !== "resolve") return;
    run.phase = run.resolvedPhase || "draft";
    run.presentation = null;
  }

  function pickDraft(run, index) {
    if (run.phase !== "draft") return { ok: false };
    const offer = run.offers[index];
    if (!offer) return { ok: false };
    applyOffer(run, offer);
    run.offers = [];
    run.night += 1;
    return startNight(run);
  }

  function pickFork(run, index) {
    if (run.phase !== "fork") return { ok: false };
    const fork = run.forkOffers[index];
    if (!fork) return { ok: false };
    applyFork(run, fork.id);
    run.forksChosen.push(fork.id);
    run.forked[run.night] = true;
    run.forkOffers = [];
    dealNight(run);
    run.phase = "plan";
    return { ok: true };
  }

  function applyFork(run, id) {
    if (id === "high") {
      run.mods.stormHarm -= 1;
      run.mods.stormWeight -= 1.5;
      run.mods.tradeWeight -= 1;
    } else if (id === "village") {
      run.mods.folkWeight += 2;
      run.mods.welcomeGrain += 1;
    } else if (id === "game") {
      run.mods.beastWeight += 2;
      run.mods.fellTimber += 1;
    } else if (id === "shrine") {
      run.trust = clampTrust(run.trust + 2);
    } else if (id === "stores") {
      run.grain += 3;
      run.timber += 2;
    } else if (id === "bell") {
      run.mods.bellRoad = true;
    }
  }

  function familyWeight(approach, run) {
    let w = approach.weight;
    if (approach.family === "folk") w += run.mods.folkWeight;
    if (approach.family === "beast") w += run.mods.beastWeight;
    if (approach.family === "storm") w += run.mods.stormWeight;
    if (approach.family === "trade") w += run.mods.tradeWeight;
    return Math.max(0.15, w);
  }

  function weightedPick(pool, run) {
    const total = pool.reduce((s, a) => s + familyWeight(a, run), 0);
    let r = rand(run) * total;
    for (let i = 0; i < pool.length; i++) {
      r -= familyWeight(pool[i], run);
      if (r <= 0) return pool[i];
    }
    return pool[pool.length - 1];
  }

  function dealNight(run) {
    const act = C.actOf(run.night);
    let picked;
    if (run.tutorial && run.night === 1) {
      picked = ["pilgrim", "wolves", "quiet_snow", "merchant"].map((id) => C.approachById(id));
    } else {
      let pool = APPROACHES.filter((a) => !a.boss && a.acts.indexOf(act) !== -1);
      picked = [];
      for (let i = 0; i < 4; i++) {
        const choice = weightedPick(pool, run);
        picked.push(choice);
        pool = pool.filter((a) => a.id !== choice.id);
      }
      if (run.night === 6) picked[3] = C.approachById("toll");
      if (run.night === 12) picked[3] = C.approachById("unfire");
    }
    let hideCount = run.mutator === "dark" ? 2 : 1;
    if (run.tutorial && run.night === 1) hideCount = 0;
    if (hasV(run, "scout")) hideCount = Math.max(0, hideCount - 1);
    const candidates = picked
      .map((p, i) => ({ p, i }))
      .filter((x) => !x.p.boss);
    shuffle(candidates, run);
    const hidden = {};
    candidates.slice(0, hideCount).forEach((x) => {
      hidden[x.i] = true;
    });
    run.slots = picked.map((p, i) => ({
      approachId: p.id,
      hidden: !!hidden[i],
      revealed: !hidden[i],
      cards: [],
    }));
    picked.forEach((p, i) => {
      if (!hidden[i]) run.codex.push("a:" + p.id);
    });
    run.hearth = [];
    run.canSwap = false;
    run.hand = [];
    if (run.tutorial && run.night === 1) {
      ["welcome", "fell", "kindle", "ward", "bargain"].forEach((id) => {
        const idx = run.deck.findIndex((c) => c.id === id);
        if (idx >= 0) run.hand.push(run.deck.splice(idx, 1)[0]);
      });
    }
    for (let i = run.hand.length; i < B.hand; i++) {
      if (!run.deck.length) {
        run.deck = shuffle(run.discard, run);
        run.discard = [];
      }
      if (!run.deck.length) break;
      run.hand.push(run.deck.pop());
    }
    run.ember = emberMax(run);
    run.pendingVillager = null;
    run.wellFed = 0;
  }

  function startNight(run) {
    if ((run.night === 5 || run.night === 9) && !run.forked[run.night]) {
      const pool = FORKS.slice();
      shuffle(pool, run);
      run.forkOffers = pool.slice(0, 3);
      run.phase = "fork";
      return { ok: true };
    }
    dealNight(run);
    run.phase = "plan";
    return { ok: true };
  }

  function createRun(opts) {
    opts = opts || {};
    const kit = KITS[opts.kit] || KITS.post;
    const seed = (opts.seed | 0) || Math.floor(Math.random() * 900000) + 1000;
    const run = {
      v: 1,
      seed,
      rng: { s: seed >>> 0 },
      nextUid: 0,
      kit: kit.id,
      mutator: opts.mutator || "white",
      tutorial: !!opts.tutorial,
      night: 1,
      phase: "plan",
      warmth: kit.warmth,
      warmthMax: kit.warmthMax,
      grain: kit.grain,
      timber: kit.timber,
      trust: kit.trust,
      wellFed: 0,
      ember: B.ember,
      deck: [],
      discard: [],
      hand: [],
      slots: [],
      hearth: [],
      villagers: [],
      buildings: [],
      mods: {
        stormHarm: 0,
        beastHarm: 0,
        folkWeight: 0,
        beastWeight: 0,
        stormWeight: 0,
        tradeWeight: 0,
        fellTimber: 0,
        welcomeGrain: 0,
        bellRoad: false,
        extraCold: 0,
      },
      forked: {},
      forksChosen: [],
      forkOffers: [],
      offers: [],
      pendingVillager: null,
      canSwap: false,
      codex: [],
      cause: null,
      stats: { welcomed: 0, felled: 0, ignored: 0, bestWarmth: kit.warmth, trustPeak: kit.trust },
      tip: !!opts.tutorial,
    };
    run.deck = shuffle(kit.deck.map((id) => makeCard(run, id)), run);
    startNight(run);
    return run;
  }

  function assignCard(run, handIndex, target) {
    if (run.phase !== "plan") return { ok: false, reason: "phase" };
    const card = run.hand[handIndex];
    if (!card) return { ok: false, reason: "card" };
    const def = cardDef(card.id);
    if (run.ember < def.cost) return { ok: false, reason: "ember" };
    if (def.target === "hearth" && target !== "hearth") return { ok: false, reason: "hearth" };
    if (def.target === "slot" && (target === "hearth" || target < 0 || target > 3)) return { ok: false, reason: "slot" };
    run.hand.splice(handIndex, 1);
    run.ember -= def.cost;
    if (target === "hearth") run.hearth.push(card);
    else run.slots[target].cards.push(card);
    if (def.lock) {
      card.locked = true;
      run.slots.forEach((s) => {
        s.revealed = true;
        run.codex.push("a:" + s.approachId);
      });
      if (card.id === "rumor") run.canSwap = true;
    }
    return { ok: true };
  }

  function unassign(run, where, index) {
    if (run.phase !== "plan") return { ok: false };
    const list = where === "hearth" ? run.hearth : run.slots[where] && run.slots[where].cards;
    if (!list || !list[index]) return { ok: false };
    const card = list[index];
    if (card.locked) return { ok: false, reason: "locked" };
    list.splice(index, 1);
    run.hand.push(card);
    run.ember += costOf(card);
    return { ok: true };
  }

  function swapSlots(run, i, j) {
    if (run.phase !== "plan" || !run.canSwap) return { ok: false };
    if (i === j || i < 0 || j < 0 || i > 3 || j > 3) return { ok: false };
    const a = run.slots[i];
    const b = run.slots[j];
    const fields = ["approachId", "hidden", "revealed"];
    fields.forEach((f) => {
      const tmp = a[f];
      a[f] = b[f];
      b[f] = tmp;
    });
    return { ok: true };
  }

  function knownTally(run) {
    const sim = clone(run);
    sim.dry = true;
    sim.slots.forEach((s) => {
      if (s.hidden && !s.revealed) {
        s.skip = true;
      }
    });
    const state = pullState(sim);
    const parts = [];
    let unknown = 0;
    if (hymnCard(sim)) gainTrust(state, sim, 1);
    if (sim.hearth.find((c) => c.id === "rumor" && c.level > 0)) gainTrust(state, sim, 1);
    for (let i = 0; i < sim.slots.length; i++) {
      const slot = sim.slots[i];
      if (slot.skip) {
        unknown += 1;
        parts.push({ index: i, unknown: true });
        continue;
      }
      const approach = C.approachById(slot.approachId);
      state.harm = approachStartHarm(state, sim, approach);
      const threat = state.harm;
      const beforeSlot = snapOf(state);
      const lines = [];
      const notes = [];
      if (!slot.cards.length) applyIgnore(state, approach, lines, notes);
      else slot.cards.forEach((card) => applyCard(state, sim, approach, card, slot.cards.length === 1, lines, notes));
      state.harm = Math.max(0, state.harm);
      state.warmth = Math.min(state.warmthMax, Math.max(0, state.warmth));
      if (state.harm > 0) state.warmth -= state.harm;
      finalizeWarmth(state);
      parts.push({
        index: i,
        unknown: false,
        harm: state.harm,
        threat,
        delta: {
          warmth: state.warmth - beforeSlot.warmth,
          grain: state.grain - beforeSlot.grain,
          timber: state.timber - beforeSlot.timber,
          trust: state.trust - beforeSlot.trust,
        },
        lines,
        warmth: state.warmth,
        grain: state.grain,
        timber: state.timber,
        trust: state.trust,
      });
      if (state.warmth <= 0) break;
    }
    const beforeDawn = snapOf(state);
    let dawnLines = [];
    if (state.warmth > 0) {
      const fakeFrames = [];
      const result = applyDawn(sim, state, fakeFrames);
      dawnLines = (fakeFrames[0] && fakeFrames[0].lines) || [];
      if (result.dead) dawnLines = fakeFrames[0].lines;
    }
    return {
      exact: unknown === 0,
      unknown,
      beforeDawn,
      after: snapOf(state),
      dead: state.warmth <= 0,
      parts,
      mouths: mouths(run),
      wellFed: run.wellFed,
      dawnLines,
    };
  }

  function describeCard(run, card, lang) {
    const up = card.level > 0;
    const L = lang === "ru";
    const mason = run && hasV(run, "mason") ? (L ? " Каменщик: ещё −1." : " Mason: −1 more.") : "";
    const smith = run && hasV(run, "smith") ? (L ? " Первое за ночь у кузнеца не тратит древесину." : " The smith waives the first timber cost each night.") : "";
    switch (card.id) {
      case "ward":
        return (L ? "Любой подход. Вред −" : "Any approach. Harm −") + ((up ? 4 : 3) + "") + (up ? (L ? " (усилен)." : " (upgraded).") : ".") + mason;
      case "kindle":
        return L
          ? "Лечит " + (up ? "3" : "2") + ". Если есть древесина — тратит 1, лечит ещё " + (up ? "3" : "2") + " и у бури снимает " + (up ? "5" : "4") + " вреда." + smith
          : "Heals " + (up ? "3" : "2") + ". Spend 1 timber to heal " + (up ? "3" : "2") + " more and cut " + (up ? "5" : "4") + " harm from a storm." + smith;
      case "welcome":
        return L
          ? "Люди: вреда нет, +" + ((up ? 3 : 2) + ((run && run.mods && run.mods.welcomeGrain) || 0)) + " зерна, доверие, иногда гость остаётся. Торг: вреда нет, зерно и древесина. Зверь и мор становятся хуже."
          : "Folk: no harm, +" + ((up ? 3 : 2) + ((run && run.mods && run.mods.welcomeGrain) || 0)) + " grain, trust, sometimes a guest stays. Trade: no harm, grain and timber. Beasts and blight get worse.";
      case "fell":
        return L
          ? "Зверь: вреда нет, зерно и древесина. Люди: вреда нет, зерно, −2 доверия. Торг: ограбление. Мор: немного вреда меньше."
          : "Beast: no harm, grain and timber. Folk: no harm, grain, −2 trust. Trade: a robbery. Blight: a little less harm.";
      case "bargain":
        return L
          ? "Бесплатно. Торг: честная сделка или долг. Люди: вред −2 и +1 зерна. Зверь: бросьте древесину, чтобы снизить вред."
          : "Free. Trade: a fair deal or a debt. Folk: harm −2 and +1 grain. Beast: throw timber to cut harm.";
      case "vigil":
        return L
          ? "Если карта на подходе одна: вред −" + (up ? "4" : "2") + " и +1 тепла. Если нет — только +1 тепла."
          : "If it is the only card here: harm −" + (up ? "4" : "2") + " and +1 warmth. Otherwise only +1 warmth.";
      case "hymn":
        return L
          ? "На очаг, цена 2. Все подходы: вред −" + (up ? "2" : "1") + ". +1 доверия."
          : "On the hearth, cost 2. Every approach: harm −" + (up ? "2" : "1") + ". +1 trust.";
      case "rumor":
        return L
          ? "На очаг. Сразу открывает все скрытые подходы и позволяет менять их местами. Карту нельзя забрать назад." + (up ? " На рассвете этой ночи +1 доверия." : "")
          : "On the hearth. Reveals every hidden approach and lets you swap them. This card locks." + (up ? " +1 trust when the night resolves." : "");
      case "snare":
        return L
          ? "Зверь: вреда нет, +1 древесины" + (up ? ", +1 зерна." : ".") + " Иначе пусто."
          : "Beast: no harm, +1 timber" + (up ? ", +1 grain." : ".") + " Otherwise nothing.";
      case "broth":
        return L
          ? "Тратит 1 зерна: +" + (up ? "4" : "3") + " тепла. Люди: ещё и вреда нет, +1 доверия."
          : "Spend 1 grain: +" + (up ? "4" : "3") + " warmth. Folk: also no harm and +1 trust.";
      case "lantern":
        return L
          ? "Сразу открывает скрытое. Буря или знак: вред −" + (up ? "5" : "3") + ". Иначе вред −1. Карту нельзя забрать назад."
          : "Reveals what is hidden. Storm or omen: harm −" + (up ? "5" : "3") + ". Otherwise harm −1. This card locks.";
      case "ironwood":
        return L
          ? "+" + (up ? "3" : "2") + " древесины. Зверь или буря: вред −" + (up ? "3" : "2") + "."
          : "+" + (up ? "3" : "2") + " timber. Beast or storm: harm −" + (up ? "3" : "2") + ".";
      case "pact":
        return L
          ? "+" + (up ? "6" : "5") + " тепла, " + (up ? "−1" : "−2") + " доверия. Знак: вреда нет."
          : "+" + (up ? "6" : "5") + " warmth, " + (up ? "−1" : "−2") + " trust. Omen: no harm.";
      case "bowl":
        return L
          ? "Люди: вреда нет, +" + (up ? "3" : "2") + " доверия, рассвет кормит на " + (up ? "2" : "1") + " рот меньше. Иначе +1 тепла и вред −1."
          : "Folk: no harm, +" + (up ? "3" : "2") + " trust, dawn feeds " + (up ? "2" : "1") + " fewer mouths. Otherwise +1 warmth and harm −1.";
      default:
        return "";
    }
  }

  /* Rumor upgrade trust is described; apply it in hymn-like pass if upgraded rumor is on hearth. */
  const _resolveSlots = resolveSlots;
  function resolveSlotsWithRumor(run) {
    const rumor = run.hearth.find((c) => c.id === "rumor" && c.level > 0);
    const pack = _resolveSlots(run);
    if (rumor && pack.state.warmth > 0) {
      gainTrust(pack.state, run, 1);
      pack.frames.unshift({
        kind: "hymn",
        lines: [line("The upgraded rumor comes back as trust. +1.", "Усиленный слух возвращается доверием. +1.")],
        snap: snapOf(pack.state),
      });
    }
    return pack;
  }

  /* Patch beginResolve to use rumor-aware resolver. Redefine by wrapping is messy.
     Apply rumor trust inside beginResolve by replacing resolveSlots call.
     I already called resolveSlots in beginResolve. I'll reassign by editing the function
     through a late hook: monkeypatch the closure by rewriting beginResolve here. */

  function beginResolve2(run) {
    if (run.phase !== "plan") return { ok: false };
    const startSnap = snapOf(run);
    const sim = clone(run);
    const resolved = resolveSlots(sim);
    writeState(sim, resolved.state);
    discardAssigned(sim);
    let outcome = { dead: false, win: false };
    if (!resolved.stopped) outcome = applyDawn(sim, resolved.state, resolved.frames);
    writeState(sim, resolved.state);
    if (resolved.stopped || outcome.dead) {
      const death = resolved.frames.filter((f) => f.kind === "death").pop();
      sim.phase = "defeat";
      sim.cause = death ? death.cause : "night";
    } else if (outcome.win) {
      const win = resolved.frames.filter((f) => f.kind === "victory").pop();
      sim.phase = "victory";
      sim.cause = win.cause;
    } else {
      sim.phase = "draft";
      sim.offers = makeOffers(sim);
    }
    sim.stats.bestWarmth = Math.min(sim.stats.bestWarmth, sim.warmth);
    noteStats(sim, resolved.frames);
    if (sim.trust > sim.stats.trustPeak) sim.stats.trustPeak = sim.trust;
    sim.canSwap = false;
    const resolvedPhase = sim.phase;
    const presentation = { frames: resolved.frames, cursor: 0, start: startSnap };
    const next = sim;
    Object.keys(run).forEach((k) => delete run[k]);
    Object.assign(run, next);
    run.presentation = presentation;
    run.phase = "resolve";
    run.resolvedPhase = resolvedPhase;
    return { ok: true };
  }

  function publicSlotPreview(run, index) {
    const slot = run.slots[index];
    if (!slot) return null;
    if (slot.hidden && !slot.revealed) return { unknown: true };
    const tally = knownTally(run);
    return tally.parts[index] || { unknown: true };
  }

  return {
    createRun,
    assignCard,
    unassign,
    swapSlots,
    beginResolve: beginResolve2,
    advancePresentation,
    finishPresentation,
    pickDraft,
    pickFork,
    knownTally,
    describeCard,
    mouths,
    emberMax,
    costOf,
    cardDef,
    hasV,
    hasB,
    allCards,
    clone,
    rand,
    BUILDINGS,
    VILLAGERS,
    CARDS,
    KITS,
    B,
  };
});
