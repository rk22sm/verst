/* Picture-book art for VERST. Play by the pictures: faces, food, fire, snow. */
(function (root) {
  function svg(body, cls, box) {
    return '<svg class="pic ' + (cls || "") + '" viewBox="' + (box || "0 0 120 90") + '" aria-hidden="true">' + body + "</svg>";
  }
  function ico(name, body) {
    return '<svg class="ico live ' + name + '" viewBox="0 0 32 32" aria-hidden="true">' + body + "</svg>";
  }

  const ICONS = {
    flame: ico("flame", '<path d="M6 22c8-2 12-8 14-14 1 6 5 8 9 7-3 3-2 6 1 8-6 1-10-1-13-4-1 4-5 6-9 6 2-1 2-2-2-3z" fill="#9a2b22"/><path d="M18 10c2-4 3-6 2-8 2 2 4 3 6 2-2 2-1 4 1 5-3 0-6-1-9 1z" fill="#e2b657"/><circle cx="20" cy="9" r="1" fill="#f6e7c1"/>'),
    bread: ico("bread", '<ellipse cx="16" cy="20" rx="11" ry="6" fill="#c47a3a"/><path d="M6 18c2-7 20-7 20 0" fill="#e8b56a"/><path d="M16 13v6M12 16h8" stroke="#9a5a24" stroke-width="1.2"/>'),
    log: ico("log", '<rect x="4" y="12" width="24" height="9" rx="4.5" fill="#f4efe6"/><path d="M8 14h4M14 16h5M20 14h3M10 18h6" stroke="#2a2118" stroke-width="1.2" stroke-linecap="round"/><circle cx="7" cy="16.5" r="3.2" fill="#e7d7bc"/>'),
    heart: ico("heart", '<path d="M16 27s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z" fill="#9a2b22"/><path d="M16 22s-5-3-5-7a3 3 0 0 1 5-2 3 3 0 0 1 5 2c0 4-5 7-5 7z" fill="#e2b657"/>'),
    snow: ico("snow", '<path d="M16 4v24M6 9l20 14M26 9 6 23M5 16h22" stroke="#d7e4ee" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="#e2b657"/>'),
    mouth: ico("mouth", '<path d="M8 26c1-7 4-10 8-10s7 3 8 10" fill="#6e2c28"/><circle cx="16" cy="11" r="4.2" fill="#e8c4a4"/><path d="M12 9c1-4 7-4 8 0" fill="#2a2118"/>'),
    ember: ico("ember", '<circle cx="16" cy="16" r="7" fill="#9a2b22"/><circle cx="16" cy="16" r="3.5" fill="#e2b657"/>'),
    shield: ico("shield", '<path d="M16 4l10 4v8c0 7-4.5 11-10 13C10.5 27 6 23 6 16V8z" fill="#1f4b6e"/><path d="M16 8l6 2.4v5c0 4-2.6 6.6-6 8-3.4-1.4-6-4-6-8v-5z" fill="#e2b657"/>'),
    folk: ico("folk", '<path d="M8 27c1-7 4-10 8-10s7 3 8 10" fill="#6e2c28"/><circle cx="16" cy="12" r="4" fill="#e8c4a4"/><path d="M11 10c1-5 9-5 10 0" fill="#2a2118"/>'),
    beast: ico("beast", '<path d="M7 20c2-6 6-8 10-6 2 1 4 0 6-3l3 2c-2 4-2 6 0 8-4 3-14 4-19-1z" fill="#c45c26"/><path d="M20 12l3-5 2 4" fill="#e2b657"/><circle cx="18" cy="15" r="1" fill="#2a2118"/>'),
    storm: ico("storm", '<path d="M8 18h16a5 5 0 1 0-1.2-9.8A6 6 0 0 0 10 12a4 4 0 0 0-2 6z" fill="#d7e4ee"/><path d="M14 20l-2 6M18 20l2 6M16 21v6" stroke="#9bb4c6" stroke-width="1.4" stroke-linecap="round"/>'),
    trade: ico("trade", '<rect x="5" y="12" width="22" height="9" rx="2" fill="#8a4b24"/><circle cx="11" cy="23" r="2" fill="#2a2118"/><circle cx="21" cy="23" r="2" fill="#2a2118"/><path d="M8 12l4-5h8l4 5" fill="#e2b657"/>'),
    omen: ico("omen", '<path d="M16 3l1.6 6h6l-4.8 3.6 1.8 6L16 15.2 11.4 18.6l1.8-6L8.4 9h6z" fill="#e2b657"/>'),
    blight: ico("blight", '<path d="M16 6c6 4 8 10 6 16-4-2-6-6-6-10-2 5-2 9-1 12-6-4-8-10-6-16 3 2 5 2 7-2z" fill="#3d5c3a"/>'),
    moon: ico("moon", '<path d="M18 6a8 8 0 1 0 6 13 7 7 0 1 1-6-13z" fill="#e2b657"/>'),
    door: ico("door", '<path d="M9 28V7h12v21" fill="#8a4b24"/><path d="M12 10h6v15h-6z" fill="#e2b657"/><circle cx="17" cy="18" r="1" fill="#2a2118"/>'),
    note: ico("note", '<circle cx="11" cy="22" r="3.5" fill="#9a2b22"/><path d="M14 22V7l9-2v5" stroke="#e2b657" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),
    star: ico("omen", '<path d="M16 3l1.6 6h6l-4.8 3.6 1.8 6L16 15.2 11.4 18.6l1.8-6L8.4 9h6z" fill="#e2b657"/>'),
  };

  function icon(name) {
    return ICONS[name] || ICONS.flame;
  }

  function face(cx, cy, r) {
    const eye = Math.max(1.1, r * 0.08);
    return (
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e8c4a4"/>' +
      '<circle cx="' + (cx - r * 0.28) + '" cy="' + (cy - r * 0.02) + '" r="' + eye + '" fill="#2a2118"/>' +
      '<circle cx="' + (cx + r * 0.28) + '" cy="' + (cy - r * 0.02) + '" r="' + eye + '" fill="#2a2118"/>' +
      '<path d="M' + (cx - r * 0.22) + " " + (cy + r * 0.32) + "h" + r * 0.44 + '" stroke="#8a4b3a" fill="none" stroke-width="1.2" stroke-linecap="round"/>'
    );
  }

  const SCENES = {
    person: svg(
      '<ellipse cx="60" cy="84" rx="22" ry="4" fill="#efd3b4"/>' +
      '<path d="M38 80c1-20 8-30 22-30s21 10 22 30" fill="#f4a0b8"/>' +
      '<path d="M48 56h24l-3 8H51z" fill="#fff7ea"/>' +
      '<path d="M42 34c2-12 8-16 18-16s16 4 18 16" fill="#8a4b24"/>' +
      face(60, 40, 15)
    ),
    wolf: svg(
      '<ellipse cx="60" cy="84" rx="20" ry="4" fill="#efd3b4"/>' +
      '<ellipse cx="60" cy="70" rx="20" ry="10" fill="#f0c9a4"/>' +
      '<polygon points="40,34 32,12 52,30" fill="#e7b98a"/>' +
      '<polygon points="80,34 88,12 68,30" fill="#e7b98a"/>' +
      '<polygon points="41,32 36,18 50,30" fill="#ffb7c8"/>' +
      '<polygon points="79,32 84,18 70,30" fill="#ffb7c8"/>' +
      face(60, 42, 15) +
      '<ellipse cx="60" cy="52" rx="6" ry="3.6" fill="#fff6ea"/>' +
      '<circle cx="60" cy="52" r="1.8" fill="#e07a8a"/>'
    ),
    snow: svg(
      '<circle cx="16" cy="14" r="2.2" fill="#fff"/><circle cx="32" cy="8" r="1.5" fill="#fff"/>' +
      '<circle cx="90" cy="10" r="2" fill="#fff"/><circle cx="106" cy="24" r="1.4" fill="#fff"/>' +
      '<ellipse cx="60" cy="84" rx="22" ry="4" fill="#d5e6f2"/>' +
      '<path d="M36 80c2-20 10-30 24-30s22 10 24 30" fill="#7eafd4"/>' +
      '<path d="M46 56h28l-4 8H50z" fill="#fff"/>' +
      '<path d="M40 40c1-12 8-18 20-18s19 6 20 18" fill="#d7e8f4"/>' +
      face(60, 42, 13)
    ),
    bread: svg(
      '<ellipse cx="60" cy="82" rx="28" ry="5" fill="#efd3b4"/>' +
      '<ellipse cx="60" cy="58" rx="34" ry="16" fill="#e08a3c"/>' +
      '<ellipse cx="60" cy="52" rx="34" ry="14" fill="#ffd29a"/>' +
      '<path d="M32 52c6 2 12 2 18 0s12-2 20 0 12 2 18 0" stroke="#e08a3c" stroke-width="1.6" fill="none"/>' +
      face(60, 48, 10)
    ),
    log: svg(
      '<ellipse cx="60" cy="84" rx="28" ry="4" fill="#efd3b4"/>' +
      '<rect x="22" y="60" width="76" height="14" rx="7" fill="#a86832"/>' +
      '<rect x="28" y="44" width="64" height="14" rx="7" fill="#c47a45"/>' +
      '<circle cx="34" cy="67" r="6" fill="#f0c48a"/><circle cx="34" cy="67" r="2" fill="#6b3a22"/>' +
      '<circle cx="36" cy="51" r="6" fill="#f0c48a"/><circle cx="36" cy="51" r="2" fill="#6b3a22"/>' +
      '<circle cx="84" cy="67" r="6" fill="#e7b98a"/><circle cx="86" cy="51" r="6" fill="#e7b98a"/>' +
      face(60, 34, 8)
    ),
    cart: svg(
      '<ellipse cx="60" cy="84" rx="30" ry="4" fill="#efd3b4"/>' +
      '<rect x="26" y="52" width="68" height="18" rx="6" fill="#e08a3c"/>' +
      '<rect x="30" y="48" width="60" height="8" rx="3" fill="#f4a259"/>' +
      '<circle cx="40" cy="72" r="6" fill="#5c3b2e"/><circle cx="80" cy="72" r="6" fill="#5c3b2e"/>' +
      '<circle cx="40" cy="72" r="2" fill="#ffd7ba"/><circle cx="80" cy="72" r="2" fill="#ffd7ba"/>' +
      face(60, 34, 12)
    ),
    owl: svg(
      '<ellipse cx="60" cy="84" rx="18" ry="4" fill="#e4d8f4"/>' +
      '<ellipse cx="60" cy="56" rx="22" ry="22" fill="#efe7ff"/>' +
      '<polygon points="34,40 22,28 40,36" fill="#d9cff8"/>' +
      '<polygon points="86,40 98,28 80,36" fill="#d9cff8"/>' +
      '<circle cx="50" cy="52" r="7" fill="#fff"/><circle cx="70" cy="52" r="7" fill="#fff"/>' +
      '<circle cx="51" cy="53" r="3" fill="#3d4a5c"/><circle cx="71" cy="53" r="3" fill="#3d4a5c"/>' +
      '<path d="M56 62l4 5 4-5" fill="#ffb703"/>'
    ),
    star: svg(
      '<polygon points="60,10 68,34 94,34 74,50 82,76 60,60 38,76 46,50 26,34 52,34" fill="#ffe08a"/>' +
      '<polygon points="60,22 65,38 82,38 68,48 74,64 60,54 46,64 52,48 38,38 55,38" fill="#fff6c8"/>' +
      face(60, 46, 10)
    ),
    fire: svg(
      '<path class="tail" d="M54 46c18-22 46-24 60-12-22 6-36 14-46 24z" fill="#e2b657"/>' +
      '<path class="tail" d="M50 52c22-8 48-2 62 14-26-2-42-4-54-8z" fill="#9a2b22"/>' +
      '<path class="tail" d="M48 58c16 6 40 16 54 22-24-6-40-12-50-16z" fill="#e2b657"/>' +
      '<ellipse cx="42" cy="56" rx="16" ry="11" fill="#7d241c"/>' +
      '<path d="M34 52c8-16 24-18 30-4-10 2-20 4-30 4z" fill="#e2b657"/>' +
      '<path d="M50 50c4-12 6-20 2-28" stroke="#7d241c" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="50" cy="20" r="6" fill="#7d241c"/>' +
      '<path d="M54 18l10-2-7 5z" fill="#e2b657"/>' +
      '<path d="M46 14c2-7 8-8 9-4-4 0-7 1-9 4z" fill="#e2b657"/>' +
      '<circle cx="51" cy="19" r="1.1" fill="#f6e7c1"/>',
      "bird"
    ),
    blight: svg(
      '<ellipse cx="60" cy="84" rx="24" ry="4" fill="#d5ecc4"/>' +
      '<ellipse cx="60" cy="52" rx="28" ry="18" fill="#c7e8b0"/>' +
      face(60, 48, 12) +
      '<rect x="74" y="44" width="14" height="8" rx="3" fill="#fff" opacity=".85"/>'
    ),
    moon: svg(
      '<circle cx="60" cy="46" r="26" fill="#e4d8f8"/>' +
      '<circle cx="60" cy="46" r="20" fill="#f7f3ff"/>' +
      face(60, 46, 12)
    ),
    door: svg(
      '<rect x="34" y="12" width="52" height="68" rx="8" fill="#c47a45"/>' +
      '<rect x="40" y="18" width="40" height="56" rx="4" fill="#f4a259"/>' +
      face(60, 42, 13) +
      '<circle cx="74" cy="48" r="2.4" fill="#fff7ea"/>'
    ),
    note: svg(
      '<circle cx="46" cy="66" r="10" fill="#f08bb0"/>' +
      '<path d="M56 66V28l26-8v14" stroke="#3d4a5c" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      face(60, 36, 12)
    ),
    bowl: svg(
      '<ellipse cx="60" cy="62" rx="34" ry="14" fill="#fff7ea" stroke="#e08a3c" stroke-width="3"/>' +
      '<path d="M30 56c8 16 52 16 60 0" fill="#ffb703"/>' +
      face(60, 40, 11)
    ),
    shield: svg(
      '<path d="M60 8l34 12v22c0 22-14 36-34 42C40 78 26 64 26 42V20z" fill="#7eb6e0"/>' +
      '<path d="M60 16l24 8v16c0 16-10 26-24 32-14-6-24-16-24-32V24z" fill="#b9ddf2"/>' +
      '<path d="M46 44l10 10 18-20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'
    ),
    vigil: svg(
      '<ellipse cx="60" cy="84" rx="22" ry="4" fill="#efd3b4"/>' +
      '<rect x="56" y="22" width="8" height="22" rx="3" fill="#ffb703"/>' +
      '<circle cx="60" cy="18" r="8" fill="#fff3c4"/>' +
      face(60, 52, 14)
    ),
    pact: svg(
      '<path d="M48 58h24" stroke="#ffb703" stroke-width="6" stroke-linecap="round"/>' +
      face(42, 44, 12) + face(78, 44, 12)
    ),
    snare: svg(
      '<ellipse cx="60" cy="62" rx="24" ry="8" fill="none" stroke="#e07a8a" stroke-width="3"/>' +
      '<path d="M60 54c8-14 20-14 20-4" stroke="#e07a8a" stroke-width="3" fill="none"/>' +
      face(60, 36, 12)
    ),
  };

  const CARD_SCENE = {
    ward: "shield",
    kindle: "fire",
    welcome: "door",
    fell: "wolf",
    bargain: "cart",
    vigil: "vigil",
    hymn: "note",
    rumor: "moon",
    snare: "snare",
    broth: "bowl",
    lantern: "vigil",
    ironwood: "log",
    pact: "pact",
    bowl: "bowl",
  };

  const MARKS = {
    ward: [["folk", "good"], ["beast", "good"], ["storm", "good"], ["trade", "good"], ["omen", "good"], ["blight", "good"]],
    kindle: [["storm", "good"], ["folk", "ok"], ["beast", "ok"], ["omen", "ok"]],
    welcome: [["folk", "good"], ["trade", "good"], ["omen", "good"], ["beast", "bad"], ["blight", "bad"]],
    fell: [["beast", "good"], ["blight", "good"], ["folk", "mix"], ["trade", "mix"]],
    bargain: [["trade", "good"], ["folk", "good"], ["beast", "ok"]],
    vigil: [["folk", "ok"], ["beast", "ok"], ["storm", "ok"], ["trade", "ok"]],
    hymn: [["folk", "good"], ["beast", "good"], ["storm", "good"], ["omen", "good"]],
    rumor: [["moon", "good"]],
    snare: [["beast", "good"]],
    broth: [["folk", "good"], ["flame", "good"]],
    lantern: [["storm", "good"], ["omen", "good"], ["moon", "good"]],
    ironwood: [["beast", "good"], ["storm", "good"], ["log", "good"]],
    pact: [["omen", "good"], ["flame", "good"]],
    bowl: [["folk", "good"], ["heart", "good"]],
  };

  function scene(kind) {
    return SCENES[kind] || SCENES.fire;
  }

  function cardScene(id) {
    return scene(CARD_SCENE[id] || "fire");
  }

  function marks(id) {
    const row = MARKS[id] || [];
    return '<span class="marks">' + row.map(function (pair) {
      return '<i class="mark ' + pair[1] + '">' + icon(pair[0]) + "</i>";
    }).join("") + "</span>";
  }

  function chip(kind, n) {
    if (!n) return "";
    const cls = n > 0 ? "up" : "down";
    const sign = n > 0 ? "+" : "";
    return '<span class="fx ' + cls + '">' + icon(kind) + "<b>" + sign + n + "</b></span>";
  }

  function chips(delta) {
    if (!delta) return "";
    return '<span class="fxs">' +
      chip("flame", delta.warmth) +
      chip("bread", delta.grain) +
      chip("log", delta.timber) +
      chip("heart", delta.trust) +
      "</span>";
  }

  function snows(landed) {
    if (!landed) return '<span class="fx safe">' + icon("shield") + "</span>";
    return '<span class="fx cold">' + icon("snow") + "<b>" + landed + "</b></span>";
  }

  function flakes() {
    let html = "";
    for (let i = 0; i < 18; i++) {
      const size = 3 + (i % 4);
      const drift = i % 2 ? "drift" : "";
      html += '<i class="' + drift + '" style="left:' + ((i * 17) % 100) + "%;width:" + size + "px;height:" + size + "px;opacity:" + (0.55 + (i % 3) * 0.15) + ";animation-duration:" + (8 + (i % 6)) + "s;animation-delay:-" + (i * 0.7) + 's"></i>';
    }
    return '<div class="snowfield" aria-hidden="true">' + html + "</div>";
  }

  root.VERST_PICTURES = { icon, scene, cardScene, marks, chips, chip, snows, flakes };
})(typeof self !== "undefined" ? self : this);
