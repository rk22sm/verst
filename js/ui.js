/* VERST — interface. */
(function () {
  const E = window.VERST_ENGINE;
  const C = window.VERST_CONTENT;
  const A = window.VERST_AUDIO;
  const P = window.VERST_PICTURES;
  const app = document.getElementById("app");
  const RUN_KEY = "verst-run-v1";
  const META_KEY = "verst-meta-v1";

  const TEXT = {
    en: {
      title: "VERST",
      lede: "Keep the last mile-fire burning for twelve nights.",
      time: "A full winter is about half an hour. If it dies early, the road is still there.",
      begin: "Begin winter",
      continue: "Continue",
      last: "Last winter",
      how: "How the fire works",
      codex: "Ledger",
      close: "Close",
      seed: "Seed",
      random: "blank = random",
      lesson: "Teach night one",
      sound: "Sound",
      lightType: "Light",
      darkType: "Dark",
      face: "Face the night",
      unspent: "Unspent embers burn away. You do not have to spend them.",
      next: "Next",
      skip: "Skip to the result",
      morning: "Take this and go on",
      forkTitle: "The mile bends",
      forkLede: "Choose a road. It lasts the rest of the winter.",
      draftTitle: "Morning offers one thing",
      draftLede: "The other two are gone by noon.",
      exact: "Exact tally",
      known: "Known tally",
      dark: "The dark is not in this sum.",
      dies: "The fire does not reach dawn.",
      holds: "The cage would still be lit.",
      hearth: "Hearth",
      hearthHint: "Hymn and rumor are sung here.",
      hidden: "Unreadable",
      hiddenBlurb: "A rumor or a lantern will name it.",
      harm: "Harm",
      none: "No harm",
      back: "take back",
      swap: "Swap visitors",
      swapping: "Choose two approaches",
      cancel: "Cancel swap",
      another: "Another winter",
      menu: "Back to the post",
      tip: "Night one is a lesson. Folk want a welcome, beasts want force, storms want timber on the fire, trade wants a deal. You cannot answer all four.",
      dismiss: "I have it",
      mouths: "mouths",
      embers: "embers",
      deck: "cards in the winter",
      warmth: "Warmth",
      grain: "Grain",
      timber: "Timber",
      trust: "Trust",
      upgraded: "upgraded",
      asked: "Asks to stay",
      mouth: "+1 mouth",
      lockedKit: "Locked",
      wins: "wins",
      winters: "winters",
      best: "deepest night",
      pager: "One-pager",
      white: "White year",
      darkMut: "Black verst",
      darkMutText: "Two approaches stay hidden. Unlocked after any finished winter.",
      postRoad: "The ordinary mile.",
      reason: {
        ember: "Not enough embers.",
        hearth: "This one is sung to the hearth.",
        slot: "This one meets a visitor, not the fire.",
        locked: "You already looked. That card stays.",
      },
    },
    ru: {
      title: "ВЕРСТА",
      lede: "Двенадцать ночей у последнего верстового огня.",
      time: "Полная зима занимает около получаса. Если огонь погас раньше — дорога никуда не делась.",
      begin: "Начать зиму",
      continue: "Продолжить",
      last: "Прошлая зима",
      how: "Как устроен огонь",
      codex: "Журнал",
      close: "Закрыть",
      seed: "Зерно зимы",
      random: "пусто = случайно",
      lesson: "Объяснить первую ночь",
      sound: "Звук",
      lightType: "Светлая",
      darkType: "Тёмная",
      face: "Встретить ночь",
      unspent: "Непотраченные угли сгорают. Тратить все не обязательно.",
      next: "Дальше",
      skip: "Сразу к итогу",
      morning: "Взять и идти дальше",
      forkTitle: "Верста сворачивает",
      forkLede: "Выберите дорогу. Она останется до конца зимы.",
      draftTitle: "Утро предлагает одно",
      draftLede: "Два других к полудню исчезнут.",
      exact: "Точный счёт",
      known: "Известный счёт",
      dark: "Тьма в этот счёт не входит.",
      dies: "До рассвета огонь не доживёт.",
      holds: "Клетка ещё будет гореть.",
      hearth: "Очаг",
      hearthHint: "Сюда ставят гимн и слух.",
      hidden: "Не разобрать",
      hiddenBlurb: "Слух или фонарь назовёт, кто это.",
      harm: "Вред",
      none: "Вреда нет",
      back: "забрать",
      swap: "Поменять местами",
      swapping: "Выберите два подхода",
      cancel: "Отменить обмен",
      another: "Ещё одна зима",
      menu: "К столбу",
      tip: "Первая ночь — урок. Людей впускают, зверей встречают силой, бурю кормят древесиной, с торгом заключают сделку. Ответить всем четверым не выйдет.",
      dismiss: "Понял",
      mouths: "ртов",
      embers: "углей",
      deck: "карт в зиме",
      warmth: "Тепло",
      grain: "Зерно",
      timber: "Древесина",
      trust: "Доверие",
      upgraded: "усилено",
      asked: "Просится остаться",
      mouth: "+1 рот",
      lockedKit: "Закрыто",
      wins: "побед",
      winters: "зим",
      best: "дальше всего",
      pager: "Ванпейджер",
      white: "Белый год",
      darkMut: "Чёрная верста",
      darkMutText: "Два подхода остаются скрытыми. Открывается после любой законченной зимы.",
      postRoad: "Обычная верста.",
      reason: {
        ember: "Не хватает углей.",
        hearth: "Это поют у очага.",
        slot: "Это встречает гостя, а не огонь.",
        locked: "Вы уже посмотрели. Карта остаётся.",
      },
    },
  };

  const S = {
    lang: "en",
    meta: null,
    run: null,
    screen: "menu",
    kit: "post",
    mutator: "white",
    tutorial: true,
    seedText: "",
    selected: null,
    swapArm: false,
    swapFirst: null,
    toast: "",
    overlay: null,
    unlockNote: [],
  };

  function t(key) {
    const pack = TEXT[S.lang] || TEXT.en;
    return pack[key] || TEXT.en[key] || key;
  }
  function L(obj) {
    if (!obj) return "";
    return obj[S.lang] || obj.en || "";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function defaultMeta() {
    return {
      winters: 0,
      wins: 0,
      bestNight: 0,
      trustPeak: 0,
      kits: { post: true, lodge: false, chapel: false },
      mutators: { white: true, dark: false },
      codex: [],
      sound: true,
      theme: "light",
    };
  }
  function load() {
    try {
      S.meta = Object.assign(defaultMeta(), JSON.parse(localStorage.getItem(META_KEY) || "{}"));
    } catch (err) {
      S.meta = defaultMeta();
    }
    S.lang = S.meta.lang || ((navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en");
    S.tutorial = S.meta.winters === 0;
    A.muted = S.meta.sound === false;
    try {
      const raw = JSON.parse(localStorage.getItem(RUN_KEY) || "null");
      if (raw && raw.v === 1) S.run = raw;
    } catch (err) {
      S.run = null;
    }
  }
  function save() {
    S.meta.lang = S.lang;
    S.meta.sound = !A.muted;
    try {
      localStorage.setItem(META_KEY, JSON.stringify(S.meta));
      if (S.run) localStorage.setItem(RUN_KEY, JSON.stringify(S.run));
      else localStorage.removeItem(RUN_KEY);
    } catch (err) { /* private mode */ }
  }
  function seenSet() {
    const ids = (S.meta.codex || []).concat((S.run && S.run.codex) || []);
    return new Set(ids);
  }
  function rememberCodex(ids) {
    if (!S.run) return;
    const have = new Set(S.run.codex || []);
    ids.forEach((id) => have.add(id));
    S.run.codex = Array.from(have);
  }

  function settle() {
    const run = S.run;
    if (!run || run.settled || (run.phase !== "victory" && run.phase !== "defeat")) return;
    const before = {
      lodge: S.meta.kits.lodge,
      chapel: S.meta.kits.chapel,
      dark: S.meta.mutators.dark,
    };
    run.settled = true;
    S.meta.winters += 1;
    if (run.phase === "victory") S.meta.wins += 1;
    S.meta.bestNight = Math.max(S.meta.bestNight, run.night);
    S.meta.trustPeak = Math.max(S.meta.trustPeak, (run.stats && run.stats.trustPeak) || 0, run.trust || 0);
    if (S.meta.bestNight >= 8 || run.phase === "victory") S.meta.kits.lodge = true;
    if (S.meta.trustPeak >= 6) S.meta.kits.chapel = true;
    S.meta.mutators.dark = true;
    const found = new Set(S.meta.codex || []);
    (run.codex || []).forEach((id) => found.add(id));
    E.allCards(run).forEach((c) => found.add("c:" + c.id));
    run.buildings.forEach((id) => found.add("b:" + id));
    run.villagers.forEach((id) => found.add("v:" + id));
    S.meta.codex = Array.from(found);
    S.unlockNote = [];
    if (!before.lodge && S.meta.kits.lodge) S.unlockNote.push(L(C.KITS.lodge.name));
    if (!before.chapel && S.meta.kits.chapel) S.unlockNote.push(L(C.KITS.chapel.name));
    if (!before.dark && S.meta.mutators.dark) S.unlockNote.push(t("darkMut"));
    save();
  }

  function toast(key) {
    const pack = (TEXT[S.lang] || TEXT.en).reason || {};
    S.toast = pack[key] || key;
    render();
    clearTimeout(S.toastTimer);
    S.toastTimer = setTimeout(() => {
      S.toast = "";
      render();
    }, 1600);
  }

  function glyph(kind) {
    const paths = {
      person: '<circle cx="32" cy="16" r="7"/><path d="M20 50c2-12 8-16 12-16s10 4 12 16"/>',
      wolf: '<path d="M10 30 22 14l8 10 8-12 12 18-8 16H18z"/>',
      snow: '<path d="M32 8v48M16 16l32 32M48 16 16 48M8 32h48"/>',
      cart: '<rect x="10" y="24" width="36" height="16" rx="2"/><circle cx="20" cy="46" r="5"/><circle cx="40" cy="46" r="5"/>',
      owl: '<circle cx="24" cy="28" r="6"/><circle cx="40" cy="28" r="6"/><path d="M32 34l-6 10h12z"/>',
      star: '<path d="M32 8l5 14h15l-12 9 5 15-13-9-13 9 5-15-12-9h15z"/>',
      fire: '<path d="M32 8c6 10 12 12 12 22a12 12 0 1 1-24 0c0-8 4-12 8-18 1 4 2 6 4 6 0-4 0-8 0-10z"/>',
    };
    return '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round">' + (paths[kind] || paths.fire) + "</svg>";
  }

  function nightDots(n) {
    let html = '<span class="nights" aria-hidden="true">';
    for (let i = 1; i <= 12; i++) html += '<i class="' + (i < n ? "on" : "") + (i === n ? " now" : "") + '"></i>';
    return html + "</span>";
  }

  function toy(kind, value) {
    const key = kind === "bread" ? "grain" : kind === "log" ? "timber" : kind === "heart" ? "trust" : kind === "mouth" ? "mouths" : "warmth";
    const label = t(key);
    return '<span class="toy" title="' + esc(label) + '">' + P.icon(kind) + '<span class="toy-read"><b>' + value + "</b><small>" + esc(label) + "</small></span></span>";
  }

  function sayDelta(delta) {
    if (!delta) return "";
    const rows = [
      ["warmth", delta.warmth],
      ["grain", delta.grain],
      ["timber", delta.timber],
      ["trust", delta.trust],
    ];
    const parts = [];
    rows.forEach(function (row) {
      const n = row[1];
      if (!n) return;
      const sign = n > 0 ? "+" : "";
      parts.push('<b class="' + (n > 0 ? "up" : "down") + '">' + sign + n + " " + esc(t(row[0]).toLowerCase()) + "</b>");
    });
    if (!parts.length) return '<p class="say">' + esc(t("none")) + "</p>";
    return '<p class="say">' + parts.join('<span class="dot"> · </span>') + "</p>";
  }

  function themeSwitch() {
    const cur = S.meta.theme === "dark" ? "dark" : "light";
    return '<span class="themes">' +
      '<button class="icon-btn' + (cur === "light" ? " on" : "") + '" data-act="theme" data-theme="light">' + esc(t("lightType")) + "</button>" +
      '<button class="icon-btn' + (cur === "dark" ? " on" : "") + '" data-act="theme" data-theme="dark">' + esc(t("darkType")) + "</button></span>";
  }

  function topbar(run) {
    const fire = Math.max(0.55, run.warmth / Math.max(1, run.warmthMax)).toFixed(2);
    const bldgIcon = { granary: "bread", palisade: "shield", bell: "note", shrine: "omen", smokehouse: "flame", beacon: "star", brazier: "ember" };
    const seals = run.buildings.map((id) => '<button class="seal" data-act="noop" title="' + esc(L(C.BUILDINGS[id].name) + " — " + L(C.BUILDINGS[id].text)) + '">' + P.icon(bldgIcon[id] || "shield") + "</button>").join("")
      + run.villagers.map((id) => '<button class="seal" data-act="noop" title="' + esc(L(C.VILLAGERS[id].name) + " — " + L(C.VILLAGERS[id].text)) + '">' + P.icon("folk") + "</button>").join("");
    return (
      '<header class="topbar">' +
      '<button class="brand" data-act="menu-save">' + esc(t("title")) + "</button>" +
      '<div class="nightline"><strong>' + esc(S.lang === "ru" ? "Ночь " + run.night : "Night " + run.night) + "</strong>" + nightDots(run.night) + "</div>" +
      '<div class="meters">' +
      '<span class="toy fire" style="--fire:' + fire + '" title="' + esc(t("warmth")) + '">' + P.scene("fire") + '<span class="toy-read"><b>' + run.warmth + "</b><small>" + esc(t("warmth")) + "</small></span></span>" +
      toy("bread", run.grain) + toy("log", run.timber) + toy("heart", run.trust) + toy("mouth", E.mouths(run)) +
      "</div>" +
      '<div class="row">' + themeSwitch() + '<button class="icon-btn" data-act="lang">' + (S.lang === "ru" ? "EN" : "RU") + '</button><button class="icon-btn" data-act="sound">' + esc(t("sound")) + "</button>" +
      '<button class="icon-btn" data-act="overlay" data-which="rules">' + esc(t("how")) + "</button></div></header>" +
      (seals ? '<div class="company">' + seals + "</div>" : "")
    );
  }

  function renderMenu() {
    const kits = ["post", "lodge", "chapel"].map((id) => {
      const kit = C.KITS[id];
      const open = S.meta.kits[id];
      return '<button class="kit' + (S.kit === id ? " on" : "") + '" data-act="kit" data-id="' + id + '"' + (open ? "" : " disabled") + "><b>" + esc(L(kit.name)) + "</b><br><span>" + esc(open ? L(kit.blurb) : t("lockedKit")) + "</span></button>";
    }).join("");
    const cont = S.run && (S.run.phase === "plan" || S.run.phase === "fork" || S.run.phase === "draft" || S.run.phase === "resolve");
    const ended = S.run && (S.run.phase === "victory" || S.run.phase === "defeat");
    app.innerHTML = P.flakes() +
      '<div class="shell"><div class="menu-top"><button class="brand" data-act="noop">' + esc(t("title")) + '</button><div class="row">' + themeSwitch() + '<button class="icon-btn" data-act="lang">' + (S.lang === "ru" ? "EN" : "RU") + '</button><button class="icon-btn" data-act="sound">' + esc(t("sound")) + (A.muted ? " · off" : "") + "</button></div></div>" +
      '<div class="cover"><div class="poster"><h1>' + esc(t("title")) + "</h1><p class=\"lede\">" + esc(t("lede")) + '</p><p class="sub">' + esc(t("time")) + "</p>" +
      '<div class="row" style="margin-top:16px"><button class="btn primary" data-act="new">' + esc(t("begin")) + "</button>" +
      (cont ? '<button class="btn ghost" data-act="continue">' + esc(t("continue")) + "</button>" : "") +
      (ended ? '<button class="btn ghost" data-act="continue">' + esc(t("last")) + "</button>" : "") +
      '<button class="btn ghost" data-act="overlay" data-which="rules">' + esc(t("how")) + "</button>" +
      '<button class="btn ghost" data-act="overlay" data-which="codex">' + esc(t("codex")) + "</button></div>" +
      '<p class="foot">' + S.meta.winters + " " + esc(t("winters")) + " · " + S.meta.wins + " " + esc(t("wins")) + " · " + esc(t("best")) + " " + S.meta.bestNight +
      ' · <a href="onepager.html">' + esc(t("pager")) + "</a></p></div>" +
      '<div class="post"><div class="hero-fire">' + P.scene("fire") + '</div><div class="kits">' + kits +
      '<button class="kit' + (S.mutator === "white" ? " on" : "") + '" data-act="mut" data-id="white"><b>' + esc(t("white")) + "</b><br><span>" + esc(t("postRoad")) + "</span></button>" +
      '<button class="kit' + (S.mutator === "dark" ? " on" : "") + '" data-act="mut" data-id="dark"' + (S.meta.mutators.dark ? "" : " disabled") + "><b>" + esc(t("darkMut")) + "</b><br><span>" + esc(S.meta.mutators.dark ? t("darkMutText") : t("lockedKit")) + "</span></button>" +
      '<label class="field">' + esc(t("seed")) + " <input id=\"seed\" value=\"" + esc(S.seedText) + "\" inputmode=\"numeric\" placeholder=\"" + esc(t("random")) + "\"></label>" +
      '<label class="field"><span><input id="tutorial" type="checkbox"' + (S.tutorial ? " checked" : "") + "> " + esc(t("lesson")) + "</span></label>" +
      '<p class="sub">' + esc(S.lang === "ru"
        ? "Заимка — дойти до 8-й ночи. Часовня — доверие 6. Чёрная верста — закончить любую зиму."
        : "Lodge opens at night 8. Chapel opens at trust 6. Black verst opens after any finished winter.") + "</p></div></div></div></div>";
  }

  function resourceLine(run, tally) {
    const delta = {
      warmth: tally.after.warmth - run.warmth,
      grain: tally.after.grain - run.grain,
      timber: tally.after.timber - run.timber,
      trust: tally.after.trust - run.trust,
    };
    const note = !tally.exact ? t("dark") : tally.dead ? t("dies") : t("holds");
    const hurting = tally.dead || delta.warmth < 0 || delta.grain < 0 || delta.timber < 0 || delta.trust < 0;
    const mark = tally.dead ? P.snows(1) : !tally.exact ? P.icon("moon") : hurting ? "" : P.icon("shield");
    return '<div class="tally"><div class="fxs">' + mark + P.chips(delta) + "</div>" + sayDelta(delta) + "<em>" + esc(note) + "</em></div>";
  }

  function aimFor(run) {
    if (S.selected == null) return [null, null, null, null];
    const card = run.hand[S.selected];
    if (!card || E.cardDef(card.id).target !== "slot") return [null, null, null, null];
    return [0, 1, 2, 3].map((i) => {
      if (run.slots[i].hidden && !run.slots[i].revealed) return { mystery: true };
      const sim = E.clone(run);
      if (!E.assignCard(sim, S.selected, i).ok) return null;
      const part = E.knownTally(sim).parts[i];
      if (!part || part.unknown || !part.delta) return { mystery: true };
      return part.delta;
    });
  }

  function aimClass(delta) {
    if (!delta) return "";
    if (delta.mystery) return " aim-mix";
    const vals = [delta.warmth, delta.grain, delta.timber, delta.trust];
    const up = vals.some((v) => v > 0);
    const down = vals.some((v) => v < 0);
    if (up && down) return " aim-mix";
    if (down) return " aim-bad";
    return " aim-good";
  }

  function renderPlan(run) {
    const tally = E.knownTally(run);
    const selected = S.selected != null ? run.hand[S.selected] : null;
    const aims = aimFor(run);
    const slots = run.slots.map((slot, i) => {
      const hidden = slot.hidden && !slot.revealed;
      const approach = C.approachById(slot.approachId);
      const part = tally.parts[i];
      const hot = selected && E.cardDef(selected.id).target === "slot" ? " hot" : "";
      const aim = aims[i];
      if (hidden) {
        return '<div class="approach unknown' + hot + aimClass(aim) + '" data-act="slot" data-i="' + i + '" tabindex="0">' +
          '<div class="stage-art">' + P.scene("moon") + "</div><h3>" + esc(t("hidden")) + "</h3>" +
          '<p class="blurb">' + esc(t("hiddenBlurb")) + "</p>" +
          tokens(slot, i) + "</div>";
      }
      const shown = aim && aim.warmth != null ? aim : (part && part.delta);
      const landed = aim && aim.warmth != null ? null : (part ? part.harm : approach.harm);
      const weather = landed > 0 ? " frost" : "";
      return '<div class="approach' + (approach.boss ? " boss" : "") + hot + aimClass(aim) + '" data-act="slot" data-i="' + i + '" tabindex="0">' +
        '<div class="kicker"><span class="who" title="' + esc(L(C.FAMILIES[approach.family])) + '">' + P.icon(approach.family) + esc(L(C.FAMILIES[approach.family])) + "</span>" +
        (landed == null ? "" : P.snows(landed)) + "</div>" +
        '<div class="stage-art' + weather + '">' + P.scene(approach.art === "fire" ? "fire" : approach.art) + "</div>" +
        "<h3>" + esc(L(approach.name)) + "</h3>" +
        '<p class="blurb">' + esc(L(approach.blurb)) + "</p>" +
        '<div class="' + (aim && aim.warmth != null ? "preview" : "") + '">' + P.chips(shown) + sayDelta(shown) + "</div>" +
        tokens(slot, i) + "</div>";
    }).join("");
    const cards = run.hand.map((card, i) => {
      const def = E.cardDef(card.id);
      const dim = def.cost > run.ember ? " dim" : "";
      const sel = S.selected === i ? " selected" : "";
      return '<button class="card' + dim + sel + '" data-act="select" data-i="' + i + '" aria-label="' + esc(L(def.name)) + '">' +
        '<div class="kicker"><span class="cost" title="' + esc(t("embers")) + '">' + def.cost + "</span>" + (card.level ? P.icon("star") : "<span></span>") + "</div>" +
        P.cardScene(card.id) + "<h3>" + esc(L(def.name)) + "</h3>" + P.marks(card.id) +
        '<p class="rule">' + esc(E.describeCard(run, card, S.lang)) + "</p></button>";
    }).join("");
    const hearthCards = run.hearth.map((card, i) => '<button class="token" data-act="unassign" data-where="hearth" data-index="' + i + '" aria-label="' + esc(L(E.cardDef(card.id).name)) + '">' + P.cardScene(card.id) + (card.locked ? "" : "×") + "</button>").join("");
    const hearthHot = selected && E.cardDef(selected.id).target === "hearth";
    const tip = run.tip && run.night === 1 ? '<div class="tip">' + P.icon("flame") + " " + esc(t("tip")) + ' <button class="btn" data-act="dismiss">' + esc(t("dismiss")) + "</button></div>" : "";
    const embers = '<span class="fxs">' + [0, 1, 2, 3, 4].slice(0, Math.max(run.ember, E.emberMax(run))).map((_, i) => '<span class="fx' + (i < run.ember ? "" : " dim") + '">' + P.icon("ember") + "</span>").join("") + "</span>";
    app.innerHTML = P.flakes() + '<div class="shell play">' + topbar(run) + tip + '<div class="faceoff"><div class="board">' + slots + "</div>" + resourceLine(run, tally) + "</div>" +
      '<div class="handbar"><div class="hand">' + cards + '</div><div class="hearth' + (hearthHot ? " hot" : "") + '" data-act="hearth" title="' + esc(t("hearthHint")) + '">' + P.scene("fire") + '<span class="say">' + esc(t("hearth")) + "</span>" + hearthCards + "</div></div>" +
      '<div class="actions"><div><button class="btn primary" data-act="face">' + esc(t("face")) + "</button> " +
      (run.canSwap ? '<button class="btn ghost" data-act="swap">' + P.icon("moon") + " " + esc(S.swapArm ? t("cancel") : t("swap")) + "</button>" : "") +
      "</div>" + embers + "</div></div>";
  }

  function tokens(slot, si) {
    if (!slot.cards.length) return '<div class="tokens"></div>';
    return '<div class="tokens">' + slot.cards.map((card, i) => '<button class="token" data-act="unassign" data-where="' + si + '" data-index="' + i + '" aria-label="' + esc(L(E.cardDef(card.id).name)) + '">' + P.cardScene(card.id) + (card.locked ? "" : "×") + "</button>").join("") + "</div>";
  }

  function snapDiff(a, b) {
    if (!a || !b) return null;
    return {
      warmth: b.warmth - a.warmth,
      grain: b.grain - a.grain,
      timber: b.timber - a.timber,
      trust: b.trust - a.trust,
    };
  }

  function renderResolve(run) {
    const frames = (run.presentation && run.presentation.frames) || [];
    const cursor = run.presentation ? run.presentation.cursor : 0;
    const frame = frames[cursor] || frames[0];
    const prev = cursor === 0 ? run.presentation.start : (frames[cursor - 1] && frames[cursor - 1].snap);
    const snap = (frame && frame.snap) || run.presentation.start;
    const fake = Object.assign({}, run, snap);
    const approach = frame && frame.approachId ? C.approachById(frame.approachId) : null;
    const mood = !frame ? "" : frame.kind === "death" ? "react-sleep" : frame.harm > 0 ? "react-cold" : "react-warm";
    const artKind = approach ? approach.art : frame && frame.kind === "death" ? "snow" : "fire";
    const title = approach ? L(approach.name) : frame && frame.kind === "death" ? (S.lang === "ru" ? "Огонёк уснул" : "The fire is sleepy") : (S.lang === "ru" ? "Рассвет" : "Dawn");
    const past = frames.slice(0, cursor).map((f) => {
      const a = f.approachId ? C.approachById(f.approachId) : null;
      return '<span class="pip">' + P.scene(a ? a.art : "fire") + "</span>";
    }).join("");
    const last = cursor >= frames.length - 1;
    app.innerHTML = P.flakes() + '<div class="shell play">' + topbar(fake) +
      '<div class="stage ' + mood + '">' + P.scene(artKind) +
      "<h3>" + esc(title) + "</h3>" +
      '<div class="fxs">' + (frame && frame.harm > 0 ? P.snows(frame.harm) : P.icon("shield")) + P.chips(snapDiff(prev, snap)) + "</div>" +
      sayDelta(snapDiff(prev, snap)) +
      (frame && frame.harm > 0 ? '<p class="say"><b class="down">' + frame.harm + " " + esc(t("harm").toLowerCase()) + "</b></p>" : "") +
      (past ? '<div class="past">' + past + "</div>" : "") +
      "</div>" +
      '<div class="actions"><button class="btn primary" data-act="next">' + esc(last ? (run.resolvedPhase === "draft" ? t("morning") : t("next")) : t("next")) + '</button><button class="btn ghost" data-act="skip">' + esc(t("skip")) + "</button></div></div>";
  }

  function buildingCue(offer) {
    if (offer.kind !== "building") return "";
    const zero = { warmth: 0, grain: 0, timber: 0, trust: 0 };
    if (offer.id === "granary" || offer.id === "smokehouse") return P.chips(Object.assign({}, zero, { grain: 1 }));
    if (offer.id === "shrine") return P.chips(Object.assign({}, zero, { grain: -1 }));
    if (offer.id === "brazier") return '<span class="fxs"><span class="fx up">' + P.icon("ember") + "<b>+1</b></span>" + P.chip("flame", -2) + "</span>";
    if (offer.id === "palisade") return '<span class="fxs"><span class="fx safe">' + P.icon("beast") + P.icon("shield") + "</span></span>";
    if (offer.id === "bell") return '<span class="fxs"><span class="fx up">' + P.icon("heart") + "<b>+1</b></span></span>";
    if (offer.id === "beacon") return '<span class="fxs"><span class="fx up">' + P.icon("heart") + P.icon("flame") + "</span></span>";
    return "";
  }

  function offerCard(offer, index) {
    let kicker = offer.kind;
    let title = "";
    let text = "";
    if (offer.kind === "card") {
      const def = C.CARDS[offer.cardId];
      kicker = S.lang === "ru" ? "Карта" : "Card";
      title = L(def.name);
      text = E.describeCard(S.run, { id: offer.cardId, level: 0 }, S.lang);
    } else if (offer.kind === "upgrade") {
      const def = C.CARDS[offer.cardId];
      kicker = S.lang === "ru" ? "Усиление" : "Upgrade";
      title = L(def.name);
      text = E.describeCard(S.run, { id: offer.cardId, level: 1 }, S.lang);
    } else if (offer.kind === "building") {
      kicker = S.lang === "ru" ? "Постройка" : "Building";
      title = L(C.BUILDINGS[offer.id].name);
      text = L(C.BUILDINGS[offer.id].text);
    } else if (offer.kind === "villager") {
      kicker = offer.asked ? t("asked") : (S.lang === "ru" ? "Человек" : "Person");
      title = L(C.VILLAGERS[offer.id].name);
      text = L(C.VILLAGERS[offer.id].text);
    } else {
      kicker = S.lang === "ru" ? "Запас" : "Stores";
      title = offer.cache === "grain" ? t("grain") : offer.cache === "timber" ? t("timber") : t("warmth");
      const bits = [];
      if (offer.grain) bits.push("+" + offer.grain + " " + t("grain"));
      if (offer.timber) bits.push("+" + offer.timber + " " + t("timber"));
      if (offer.warmth) bits.push("+" + offer.warmth + " " + t("warmth"));
      text = bits.join(", ");
    }
    const art = offer.kind === "card" || offer.kind === "upgrade" ? P.cardScene(offer.cardId)
      : offer.kind === "villager" ? P.scene("person")
      : offer.kind === "building" ? P.scene(offer.id === "granary" || offer.id === "smokehouse" ? "bread" : offer.id === "palisade" ? "shield" : offer.id === "bell" ? "note" : offer.id === "shrine" || offer.id === "beacon" ? "star" : "fire")
      : offer.cache === "grain" ? P.scene("bread") : offer.cache === "timber" ? P.scene("log") : P.scene("fire");
    const gain = offer.kind === "cache" ? P.chips({ warmth: offer.warmth || 0, grain: offer.grain || 0, timber: offer.timber || 0, trust: 0 }) : buildingCue(offer);
    const marks = offer.kind === "card" || offer.kind === "upgrade" ? P.marks(offer.cardId) : offer.kind === "villager" ? '<span class="marks"><i class="mark mix">' + P.icon("mouth") + "</i></span>" : "";
    const caption = offer.kind === "cache" ? "" : "<p>" + esc(text) + "</p>";
    return '<button class="choice" data-act="pick" data-i="' + index + '">' + art + "<h3>" + esc(title) + "</h3>" + marks + gain + caption + "</button>";
  }

  function renderDraft(run) {
    app.innerHTML = P.flakes() + '<div class="shell play"><div class="faceoff">' + topbar(run) + '<h2 class="lede">' + esc(t("draftTitle")) + '</h2><div class="choices">' + run.offers.map(offerCard).join("") + "</div></div></div>";
  }

  function renderFork(run) {
    const art = { high: "snow", village: "person", game: "wolf", shrine: "star", stores: "cart", bell: "note" };
    const cards = run.forkOffers.map((fork, i) => '<button class="choice" data-act="fork" data-i="' + i + '">' + P.scene(art[fork.id] || "fire") + "<h3>" + esc(L(fork.name)) + "</h3><p>" + esc(L(fork.text)) + "</p></button>").join("");
    app.innerHTML = P.flakes() + '<div class="shell play"><div class="faceoff">' + topbar(run) + '<h2 class="lede">' + esc(t("forkTitle")) + '</h2><div class="choices">' + cards + "</div></div></div>";
  }

  function causeCopy(run) {
    const map = {
      en: {
        night: "The fire dropped before the night finished.",
        dawn: "Morning found a black cage.",
        hunger: "Hunger finished what the cold began.",
        survive: "Twelve dawns. The cage is still lit.",
        beacon: "Trust lit the beacon. The caravan turned toward the mile.",
        both: "The twelfth dawn held, and the caravan saw it.",
      },
      ru: {
        night: "Огонь упал, не дожив до конца ночи.",
        dawn: "Утро нашло чёрную клетку.",
        hunger: "Голод доделал то, что начал холод.",
        survive: "Двенадцать рассветов. Клетка всё ещё горит.",
        beacon: "Доверие зажгло маяк. Караван свернул к версте.",
        both: "Двенадцатый рассвет удержался, и караван его увидел.",
      },
    };
    return (map[S.lang] || map.en)[run.cause] || "";
  }

  function renderEnd(run) {
    settle();
    const win = run.phase === "victory";
    const stats = run.stats || { welcomed: 0, felled: 0, ignored: 0 };
    const people = run.villagers.map((id) => L(C.VILLAGERS[id].name)).join(", ") || "—";
    const built = run.buildings.map((id) => L(C.BUILDINGS[id].name)).join(", ") || "—";
    const note = S.unlockNote.length
      ? "<p>" + esc(S.lang === "ru" ? "Открылось: " : "Opened: ") + esc(S.unlockNote.join(", ")) + "</p>"
      : "";
    app.innerHTML = P.flakes() + '<div class="shell end"><div class="hero-fire">' + P.scene(win ? "fire" : "snow") + "</div><h1>" + esc(win ? (S.lang === "ru" ? "Огонёк жив" : "The fire is still awake") : (S.lang === "ru" ? "Огонёк уснул" : "The fire went to sleep")) + "</h1><p class=\"lede\">" + esc(causeCopy(run)) + "</p>" + note +
      '<div class="stats"><span class="chip">' + esc(S.lang === "ru" ? "Ночь" : "Night") + " " + run.night + '</span><span class="chip">' + esc(t("warmth")) + " " + run.warmth + '</span><span class="chip">' + esc(t("trust")) + " " + run.trust + "</span>" +
      '<span class="chip">' + stats.welcomed + " " + esc(S.lang === "ru" ? "встреч" : "welcomed") + "</span>" +
      '<span class="chip">' + stats.felled + " " + esc(S.lang === "ru" ? "свал" : "felled") + "</span>" +
      '<span class="chip">' + stats.ignored + " " + esc(S.lang === "ru" ? "мимо" : "passed") + "</span></div>" +
      "<p>" + esc(S.lang === "ru" ? "Люди: " : "People: ") + esc(people) + "</p><p>" + esc(S.lang === "ru" ? "Двор: " : "Yard: ") + esc(built) + "</p>" +
      "<p class=\"sub\">" + esc(S.lang === "ru" ? "Зерно зимы " : "Winter seed ") + run.seed + "</p>" +
      '<div class="row"><button class="btn primary" data-act="again">' + esc(t("another")) + '</button><button class="btn ghost" data-act="to-menu">' + esc(t("menu")) + "</button></div></div>";
  }

  function rulesSheet() {
    const heads = S.lang === "ru"
      ? ["", "Заслон", "Впустить", "Свалить", "Раздуть", "Сделка"]
      : ["", "Ward", "Welcome", "Fell", "Kindle", "Bargain"];
    const rows = S.lang === "ru"
      ? [
          ["Люди", "режет вред", "еда и доверие", "еда, −доверие", "лечит", "малый торг"],
          ["Зверь", "режет вред", "становится хуже", "убит, дерево", "лечит", "бросить дрова"],
          ["Буря", "режет вред", "почти ничего", "ничего", "сильно, если есть дерево", "ничего"],
          ["Торг", "режет вред", "приём", "ограбление", "лечит", "настоящая сделка"],
          ["Знак", "режет вред", "только звезда", "ничего", "лечит", "ничего"],
          ["Мор", "режет вред", "болезни больше", "чуть слабее", "лечит", "ничего"],
        ]
      : [
          ["Folk", "cuts harm", "food and trust", "food, lose trust", "heals", "a small deal"],
          ["Beast", "cuts harm", "gets worse", "kill, timber", "heals", "throw wood"],
          ["Storm", "cuts harm", "almost nothing", "nothing", "strong, if you have timber", "nothing"],
          ["Trade", "cuts harm", "host them", "a robbery", "heals", "the real deal"],
          ["Omen", "cuts harm", "the star only", "nothing", "heals", "nothing"],
          ["Blight", "cuts harm", "more sickness", "a little weaker", "heals", "nothing"],
        ];
    const table = "<table class=\"matrix\"><tr>" + heads.map((h) => "<th>" + esc(h) + "</th>").join("") + "</tr>" +
      rows.map((r) => "<tr>" + r.map((c) => "<td>" + esc(c) + "</td>").join("") + "</tr>").join("") + "</table>";
    const steps = S.lang === "ru"
      ? [
          "Каждую ночь к огню идут четверо. Углей хватает примерно на троих.",
          "Карта работает по-разному на людей, зверей, бурю, торг, знаки и мор. Счёт под подходами говорит, чем кончится известное.",
          "На рассвете холод забирает тепло, а рты — зерно. Кончится любое — зима кончится.",
          "Доживите до двенадцатой ночи. Или постройте маяк и доведите доверие до 8 — караван придёт раньше.",
        ]
      : [
          "Each night four things come to the fire. You have embers enough for about three answers.",
          "A card changes with who it meets: folk, beast, storm, trade, omen, blight. The tally under the row tells you how the known ones end.",
          "At dawn the cold takes warmth and the mouths take grain. Run out of either and the winter ends.",
          "Last twelve nights. Or build the Beacon and reach trust 8 — the caravan comes early.",
        ];
    return '<div class="overlay" data-act="close"><div class="paper sheet" data-act="noop"><div class="row" style="justify-content:space-between"><h2>' + esc(t("how")) + '</h2><button class="btn" data-act="close">' + esc(t("close")) + "</button></div><ol>" +
      steps.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" + table + "<p>" + esc(S.lang === "ru"
        ? "Гимн и слух ставятся на очаг. Слух и фонарь сразу открывают скрытое и не возвращаются в руку. Дозор силён только если он на подходе один. Клавиши: 1–5 карта, A S D F подходы, G очаг, Enter — встретить ночь."
        : "Hymn and rumor go on the hearth. Rumor and lantern reveal the dark immediately and lock. Vigil is strong only when it is alone on an approach. Keys: 1–5 card, A S D F approaches, G hearth, Enter to face the night.") + "</p></div></div>";
  }

  function codexSheet() {
    const seen = seenSet();
    function items(prefix, dict, nameOf, textOf) {
      const known = Object.keys(dict).filter((id) => seen.has(prefix + id));
      if (!known.length) return "<p class=\"sub\">—</p>";
      return '<div class="codex-grid">' + known.map((id) => '<div class="codex-item"><b>' + esc(nameOf(id)) + "</b><br>" + esc(textOf(id)) + "</div>").join("") + "</div>";
    }
    const body =
      "<h3>" + esc(S.lang === "ru" ? "Подходы" : "Approaches") + " " + C.APPROACHES.filter((a) => seen.has("a:" + a.id)).length + "/" + C.APPROACHES.length + "</h3>" +
      items("a:", Object.fromEntries(C.APPROACHES.map((a) => [a.id, a])), (id) => L(C.approachById(id).name), (id) => L(C.approachById(id).blurb)) +
      "<h3>" + esc(S.lang === "ru" ? "Карты" : "Cards") + "</h3>" +
      items("c:", C.CARDS, (id) => L(C.CARDS[id].name), (id) => L(C.CARDS[id].flavor)) +
      "<h3>" + esc(S.lang === "ru" ? "Люди" : "People") + "</h3>" +
      items("v:", C.VILLAGERS, (id) => L(C.VILLAGERS[id].name), (id) => L(C.VILLAGERS[id].text)) +
      "<h3>" + esc(S.lang === "ru" ? "Двор" : "Yard") + "</h3>" +
      items("b:", C.BUILDINGS, (id) => L(C.BUILDINGS[id].name), (id) => L(C.BUILDINGS[id].text));
    return '<div class="overlay" data-act="close"><div class="paper sheet" data-act="noop"><div class="row" style="justify-content:space-between"><h2>' + esc(t("codex")) + '</h2><button class="btn" data-act="close">' + esc(t("close")) + "</button></div>" + body + "</div></div>";
  }

  function render() {
    document.documentElement.lang = S.lang;
    document.documentElement.setAttribute("data-theme", S.meta.theme === "dark" ? "dark" : "light");
    const run = S.run;
    if (!run || S.screen === "menu") renderMenu();
    else if (run.phase === "plan") renderPlan(run);
    else if (run.phase === "resolve") renderResolve(run);
    else if (run.phase === "draft") renderDraft(run);
    else if (run.phase === "fork") renderFork(run);
    else renderEnd(run);
    if (S.overlay === "rules") app.insertAdjacentHTML("beforeend", rulesSheet());
    if (S.overlay === "codex") app.insertAdjacentHTML("beforeend", codexSheet());
    if (S.toast) app.insertAdjacentHTML("beforeend", '<div class="toast">' + esc(S.toast) + "</div>");
  }

  function newGame() {
    const typed = parseInt(S.seedText, 10);
    const run = E.createRun({
      seed: Number.isFinite(typed) && typed > 0 ? typed : undefined,
      kit: S.meta.kits[S.kit] ? S.kit : "post",
      mutator: S.mutator === "dark" && S.meta.mutators.dark ? "dark" : "white",
      tutorial: S.tutorial,
    });
    E.allCards(run).forEach((c) => run.codex.push("c:" + c.id));
    S.run = run;
    S.screen = "play";
    S.selected = null;
    S.swapArm = false;
    S.unlockNote = [];
    save();
    A.play("ui");
    render();
  }

  function onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    const run = S.run;
    if (act === "noop") return;
    if (act === "theme") {
      S.meta.theme = el.dataset.theme === "dark" ? "dark" : "light";
      save();
      render();
      return;
    }
    if (act === "lang") {
      S.lang = S.lang === "ru" ? "en" : "ru";
      save();
      render();
      return;
    }
    if (act === "sound") {
      A.muted = !A.muted;
      if (!A.muted) A.play("ui");
      save();
      render();
      return;
    }
    if (act === "overlay") {
      S.overlay = el.dataset.which;
      render();
      return;
    }
    if (act === "close") {
      S.overlay = null;
      render();
      return;
    }
    if (act === "kit") {
      S.kit = el.dataset.id;
      render();
      return;
    }
    if (act === "mut") {
      S.mutator = el.dataset.id;
      render();
      return;
    }
    if (act === "new") return newGame();
    if (act === "continue") {
      S.screen = "play";
      render();
      return;
    }
    if (act === "menu-save") {
      save();
      S.screen = "menu";
      S.overlay = null;
      render();
      return;
    }
    if (act === "to-menu") {
      S.run = null;
      S.screen = "menu";
      save();
      render();
      return;
    }
    if (act === "again") {
      S.seedText = "";
      newGame();
      return;
    }
    if (!run) return;
    if (act === "dismiss") {
      run.tip = false;
      save();
      render();
      return;
    }
    if (act === "select") {
      const i = Number(el.dataset.i);
      const card = run.hand[i];
      if (card && E.costOf(card) > run.ember) {
        A.play("deny");
        toast("ember");
        return;
      }
      S.selected = S.selected === i ? null : i;
      S.swapArm = false;
      render();
      return;
    }
    if (act === "slot") {
      const i = Number(el.dataset.i);
      if (S.swapArm) {
        if (S.swapFirst == null) S.swapFirst = i;
        else {
          E.swapSlots(run, S.swapFirst, i);
          S.swapFirst = null;
          S.swapArm = false;
          A.play("assign");
        }
        save();
        render();
        return;
      }
      if (S.selected == null) return;
      const res = E.assignCard(run, S.selected, i);
      if (!res.ok) {
        A.play("deny");
        toast(res.reason || "slot");
        return;
      }
      S.selected = null;
      A.play("assign");
      save();
      render();
      return;
    }
    if (act === "hearth") {
      if (S.selected == null) return;
      const res = E.assignCard(run, S.selected, "hearth");
      if (!res.ok) {
        A.play("deny");
        toast(res.reason || "hearth");
        return;
      }
      S.selected = null;
      A.play("assign");
      save();
      render();
      return;
    }
    if (act === "unassign") {
      const where = el.dataset.where === "hearth" ? "hearth" : Number(el.dataset.where);
      const res = E.unassign(run, where, Number(el.dataset.index));
      if (!res.ok) {
        A.play("deny");
        toast(res.reason || "locked");
        return;
      }
      A.play("ui");
      save();
      render();
      return;
    }
    if (act === "swap") {
      S.swapArm = !S.swapArm;
      S.swapFirst = null;
      S.selected = null;
      render();
      return;
    }
    if (act === "face") {
      const res = E.beginResolve(run);
      if (!res.ok) return;
      if (run.presentation) {
        const frame = run.presentation.frames[0];
        if (frame && frame.approachId) rememberCodex(["a:" + frame.approachId]);
      }
      A.play("resolve");
      save();
      render();
      return;
    }
    if (act === "next" || act === "skip") {
      if (run.phase !== "resolve") return;
      const step = () => {
        const frame = run.presentation && run.presentation.frames[run.presentation.cursor];
        if (frame && frame.approachId) rememberCodex(["a:" + frame.approachId]);
        E.advancePresentation(run);
      };
      if (act === "skip") {
        let guard = 0;
        while (run.phase === "resolve" && guard < 30) {
          step();
          guard += 1;
        }
      } else step();
      if (run.phase === "victory") A.play("good");
      else if (run.phase === "defeat") A.play("bad");
      else A.play("resolve");
      save();
      render();
      return;
    }
    if (act === "pick") {
      E.pickDraft(run, Number(el.dataset.i));
      A.play("good");
      save();
      render();
      return;
    }
    if (act === "fork") {
      E.pickFork(run, Number(el.dataset.i));
      A.play("ui");
      save();
      render();
      return;
    }
  }

  function onKey(e) {
    if (e.repeat) return;
    if (e.target && e.target.matches && e.target.matches("input, textarea")) return;
    if (e.key === "Escape") {
      S.overlay = null;
      S.selected = null;
      S.swapArm = false;
      render();
      return;
    }
    const run = S.run;
    if (!run || S.screen === "menu") return;
    if (run.phase === "plan") {
      if (e.key >= "1" && e.key <= "8") {
        const i = Number(e.key) - 1;
        if (run.hand[i]) {
          S.selected = i;
          render();
        }
      }
      const map = { a: 0, s: 1, d: 2, f: 3, A: 0, S: 1, D: 2, F: 3 };
      if (map[e.key] != null && S.selected != null) {
        const res = E.assignCard(run, S.selected, map[e.key]);
        if (res.ok) {
          S.selected = null;
          A.play("assign");
          save();
          render();
        }
      }
      if ((e.key === "g" || e.key === "G") && S.selected != null) {
        const res = E.assignCard(run, S.selected, "hearth");
        if (res.ok) {
          S.selected = null;
          A.play("assign");
          save();
          render();
        }
      }
      if (e.key === "Enter") {
        E.beginResolve(run);
        A.play("resolve");
        save();
        render();
      }
    } else if (run.phase === "resolve" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      const frame = run.presentation && run.presentation.frames[run.presentation.cursor];
      if (frame && frame.approachId) rememberCodex(["a:" + frame.approachId]);
      E.advancePresentation(run);
      save();
      render();
    } else if ((run.phase === "draft" || run.phase === "fork") && e.key >= "1" && e.key <= "3") {
      const i = Number(e.key) - 1;
      if (run.phase === "draft") E.pickDraft(run, i);
      else E.pickFork(run, i);
      save();
      render();
    }
  }

  function onInput(e) {
    if (e.target.id === "seed") S.seedText = e.target.value;
    if (e.target.id === "tutorial") S.tutorial = e.target.checked;
  }

  window.addEventListener("error", (ev) => {
    const box = document.createElement("pre");
    box.className = "toast";
    box.textContent = String(ev.message || ev.error || "error");
    document.body.appendChild(box);
  });

  load();
  app.addEventListener("click", onClick);
  app.addEventListener("input", onInput);
  app.addEventListener("change", onInput);
  document.addEventListener("keydown", onKey);
  render();
})();
