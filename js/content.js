/* VERST — data. Rules live in engine.js so numbers stay in one place. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.VERST_CONTENT = api;
})(typeof self !== "undefined" ? self : this, function () {
  const BALANCE = {
    nights: 12,
    hand: 5,
    ember: 3,
    warmth: 13,
    warmthMax: 16,
    grain: 7,
    timber: 3,
    trust: 0,
    mouths: 2,
    cold: 1,
    starve: 2,
    beaconTrust: 8,
    villagerCap: 3,
    welcomeChance: 0.45,
  };

  const KITS = {
    post: {
      id: "post",
      warmth: 13,
      warmthMax: 16,
      grain: 7,
      timber: 3,
      trust: 0,
      deck: ["kindle", "kindle", "ward", "ward", "welcome", "fell", "bargain", "vigil"],
      name: { en: "The Post", ru: "Столб" },
      blurb: {
        en: "A balanced mile. Two ways to feed the fire, and one free bargain.",
        ru: "Ровная верста. Два способа греть огонь и одна бесплатная сделка.",
      },
    },
    lodge: {
      id: "lodge",
      warmth: 13,
      warmthMax: 16,
      grain: 5,
      timber: 6,
      trust: -1,
      deck: ["kindle", "ward", "ward", "fell", "fell", "snare", "bargain", "vigil"],
      name: { en: "The Lodge", ru: "Заимка" },
      blurb: {
        en: "Hunters' stores. More timber, less grain, and the road already distrusts you.",
        ru: "Охотничьи запасы. Больше древесины, меньше зерна, и дорога вам уже не верит.",
      },
    },
    chapel: {
      id: "chapel",
      warmth: 11,
      warmthMax: 13,
      grain: 6,
      timber: 2,
      trust: 2,
      deck: ["kindle", "kindle", "ward", "welcome", "welcome", "hymn", "bargain", "vigil"],
      name: { en: "The Chapel", ru: "Часовня" },
      blurb: {
        en: "A smaller fire and a head start on trust. The hymn is heavy and holy.",
        ru: "Огонь меньше, зато доверие уже есть. Гимн тяжёлый и святой.",
      },
    },
  };

  const CARDS = {
    ward: { cost: 1, target: "slot", copies: 2, name: { en: "Ward", ru: "Заслон" }, flavor: { en: "A bar across the door.", ru: "Перекладина в дверь." } },
    kindle: { cost: 1, target: "slot", copies: 2, name: { en: "Kindle", ru: "Раздуть" }, flavor: { en: "Feed the cage.", ru: "Накорми клетку огня." } },
    welcome: { cost: 1, target: "slot", copies: 2, name: { en: "Welcome", ru: "Впустить" }, flavor: { en: "The door is a decision.", ru: "Дверь — это решение." } },
    fell: { cost: 1, target: "slot", copies: 2, name: { en: "Fell", ru: "Свалить" }, flavor: { en: "End it in the yard.", ru: "Кончить это во дворе." } },
    bargain: { cost: 0, target: "slot", copies: 2, name: { en: "Bargain", ru: "Сделка" }, flavor: { en: "Nobody walks the mile for free.", ru: "По версте даром не ходят." } },
    vigil: { cost: 1, target: "slot", copies: 2, name: { en: "Vigil", ru: "Дозор" }, flavor: { en: "One pair of eyes is enough.", ru: "Одной пары глаз хватает." } },
    hymn: { cost: 2, target: "hearth", copies: 1, name: { en: "Hymn", ru: "Гимн" }, flavor: { en: "Sung into the whole yard.", ru: "Поётся на весь двор." } },
    rumor: { cost: 1, target: "hearth", copies: 1, lock: true, name: { en: "Rumor", ru: "Слух" }, flavor: { en: "The road talks if you pay it.", ru: "Дорога говорит, если заплатить." } },
    snare: { cost: 1, target: "slot", copies: 1, name: { en: "Snare", ru: "Силок" }, flavor: { en: "Wire, snow, and patience.", ru: "Проволока, снег и терпение." } },
    broth: { cost: 1, target: "slot", copies: 1, name: { en: "Broth", ru: "Похлёбка" }, flavor: { en: "Grain becomes heat.", ru: "Зерно становится теплом." } },
    lantern: { cost: 1, target: "slot", copies: 1, lock: true, name: { en: "Lantern", ru: "Фонарь" }, flavor: { en: "Names what the dark was hiding.", ru: "Называет то, что прятала тьма." } },
    ironwood: { cost: 1, target: "slot", copies: 1, name: { en: "Ironwood", ru: "Железняк" }, flavor: { en: "A log that fights back.", ru: "Полено, которое дерётся." } },
    pact: { cost: 1, target: "slot", copies: 1, name: { en: "Cinder Pact", ru: "Уговор на золе" }, flavor: { en: "Heat now. A debt of trust.", ru: "Тепло сейчас. Долг доверия." } },
    bowl: { cost: 1, target: "slot", copies: 1, name: { en: "Shared Bowl", ru: "Общая миска" }, flavor: { en: "Tonight someone eats for free.", ru: "Сегодня кто-то ест даром." } },
  };

  const BUILDINGS = {
    granary: {
      name: { en: "Granary", ru: "Амбар" },
      text: { en: "+1 grain at every dawn.", ru: "+1 зерна на каждом рассвете." },
    },
    palisade: {
      name: { en: "Palisade", ru: "Частокол" },
      text: { en: "Beasts deal 1 less harm.", ru: "Звери наносят на 1 меньше вреда." },
    },
    bell: {
      name: { en: "Yard Bell", ru: "Дворовый колокол" },
      text: { en: "The first Welcome of folk each night gives +1 trust.", ru: "Первое «Впустить» людей за ночь даёт +1 доверия." },
    },
    shrine: {
      name: { en: "Shrine", ru: "Святилище" },
      text: {
        en: "Dawn cold takes no warmth. The shrine eats 1 grain instead.",
        ru: "Рассветный холод не забирает тепло. Святилище съедает 1 зерно.",
      },
    },
    smokehouse: {
      name: { en: "Smokehouse", ru: "Коптильня" },
      text: { en: "Felling a beast gives +1 grain.", ru: "Сваленный зверь даёт +1 зерна." },
    },
    beacon: {
      name: { en: "Beacon", ru: "Маяк" },
      text: {
        en: "At dawn, trust 8 or higher ends the winter in a victory.",
        ru: "На рассвете доверие 8 и выше заканчивает зиму победой.",
      },
    },
    brazier: {
      name: { en: "Brazier", ru: "Жаровня" },
      text: {
        en: "+1 ember each night. The fire's ceiling drops by 2.",
        ru: "+1 уголь на ночь. Потолок тепла падает на 2.",
      },
    },
  };

  const VILLAGERS = {
    miller: {
      name: { en: "Miller", ru: "Мельник" },
      text: { en: "+1 grain at dawn. Another mouth to feed.", ru: "+1 зерна на рассвете. Ещё один рот." },
    },
    hunter: {
      name: { en: "Hunter", ru: "Охотник" },
      text: { en: "Beasts deal 1 less harm. Another mouth.", ru: "Звери наносят на 1 меньше вреда. Ещё один рот." },
    },
    mason: {
      name: { en: "Mason", ru: "Каменщик" },
      text: { en: "Ward cuts 1 more harm. Another mouth.", ru: "«Заслон» снимает на 1 вреда больше. Ещё один рот." },
    },
    cantor: {
      name: { en: "Cantor", ru: "Певчий" },
      text: { en: "Welcome on folk gives +1 trust. Another mouth.", ru: "«Впустить» людей даёт +1 доверия. Ещё один рот." },
    },
    herbalist: {
      name: { en: "Herbalist", ru: "Травница" },
      text: { en: "Blight deals 2 less harm. Another mouth.", ru: "Мор наносит на 2 меньше вреда. Ещё один рот." },
    },
    smith: {
      name: { en: "Smith", ru: "Кузнец" },
      text: { en: "The first Kindle each night spends no timber. Another mouth.", ru: "Первое «Раздуть» за ночь не тратит древесину. Ещё один рот." },
    },
    scout: {
      name: { en: "Scout", ru: "Дозорный" },
      text: { en: "One fewer approach stays hidden. Another mouth.", ru: "На один подход меньше остаётся скрытым. Ещё один рот." },
    },
    exile: {
      name: { en: "Exile", ru: "Изгой" },
      text: { en: "+1 ember each night. Every trust gain is 1 smaller. Another mouth.", ru: "+1 уголь на ночь. Любая прибавка доверия на 1 меньше. Ещё один рот." },
    },
  };

  const FAMILIES = {
    folk: { en: "Folk", ru: "Люди" },
    beast: { en: "Beast", ru: "Зверь" },
    storm: { en: "Storm", ru: "Буря" },
    trade: { en: "Trade", ru: "Торг" },
    omen: { en: "Omen", ru: "Знак" },
    blight: { en: "Blight", ru: "Мор" },
  };

  const APPROACHES = [
    { id: "drizzle", family: "storm", acts: [1], weight: 2, harm: 1, art: "snow", name: { en: "Drizzle", ru: "Морось" }, blurb: { en: "A thin cold. Still a bite if the cage goes hungry.", ru: "Тонкий холод. Всё равно кусает, если клетка голодна." } },
    { id: "quiet_snow", family: "storm", acts: [1, 2], weight: 3, harm: 2, art: "snow", name: { en: "Quiet Snow", ru: "Тихий снег" }, blurb: { en: "It does not knock. It settles on the fire and stays.", ru: "Не стучит. Ложится на огонь и остаётся." } },
    { id: "pilgrim", family: "folk", acts: [1, 2, 3], weight: 3, harm: 2, ignore: { trust: -1 }, art: "person", name: { en: "Pilgrim", ru: "Пилигрим" }, blurb: { en: "Hungry, polite, and keeping score.", ru: "Голодный, вежливый и всё запоминает." } },
    { id: "wolves", family: "beast", acts: [1, 2], weight: 3, harm: 3, ignore: { grain: -1 }, art: "wolf", name: { en: "Wolf Pack", ru: "Волчья стая" }, blurb: { en: "They circle the post. Grain goes first, then warmth.", ru: "Кружат у столба. Сначала зерно, потом тепло." } },
    { id: "fox", family: "beast", acts: [1], weight: 2, harm: 2, ignore: { grain: -1 }, art: "wolf", name: { en: "Grain Fox", ru: "Хлебная лиса" }, blurb: { en: "Small teeth in the sacks.", ru: "Мелкие зубы в мешках." } },
    { id: "merchant", family: "trade", acts: [1, 2, 3], weight: 2, harm: 0, art: "cart", name: { en: "Mile Merchant", ru: "Верстовой купец" }, blurb: { en: "No harm in letting them pass. A deal is how the post gets fat.", ru: "Вреда нет, если пройдут мимо. Сделка — вот чем столб жиреет." } },
    { id: "courier", family: "folk", acts: [1, 2], weight: 2, harm: 2, ignore: { trust: -1 }, art: "person", name: { en: "Lost Courier", ru: "Заблудший гонец" }, blurb: { en: "News, a crust, and nowhere else to sleep.", ru: "Вести, корка хлеба и больше негде спать." } },
    { id: "blizzard", family: "storm", acts: [2, 3], weight: 3, harm: 4, art: "snow", name: { en: "Blizzard", ru: "Буран" }, blurb: { en: "The post disappears. Only the fire proves you were here.", ru: "Столб исчезает. Только огонь доказывает, что вы были здесь." } },
    { id: "deserter", family: "folk", acts: [2, 3], weight: 2, harm: 3, ignore: { trust: -1, grain: -1 }, special: "rich", art: "person", name: { en: "Deserter", ru: "Дезертир" }, blurb: { en: "A full kit and a bad conscience. Robbery pays. The mile remembers.", ru: "Полный мешок и плохая совесть. Грабёж сыт. Верста помнит." } },
    { id: "blight_cart", family: "blight", acts: [2, 3], weight: 2, harm: 4, art: "cart", name: { en: "Blight Cart", ru: "Телега мора" }, blurb: { en: "Do not open the door. Warmth can still push the smell back.", ru: "Не открывайте дверь. Тепло ещё может отжать этот запах." } },
    { id: "owls", family: "omen", acts: [2, 3], weight: 2, harm: 3, art: "owl", name: { en: "White Owls", ru: "Белые совы" }, blurb: { en: "They sit on the crossbar and wait for a name.", ru: "Сидят на перекладине и ждут имени." } },
    { id: "thieves", family: "beast", acts: [2, 3], weight: 2, harm: 3, ignore: { timber: -2 }, art: "wolf", name: { en: "Timber Wolves", ru: "Волки у поленницы" }, blurb: { en: "They drag the woodpile into the trees if no one stops them.", ru: "Утащат поленницу в лес, если их не остановить." } },
    { id: "sister", family: "trade", tags: ["folk"], acts: [2], weight: 1, harm: 0, art: "person", name: { en: "Sister of the Mile", ru: "Сестра версты" }, blurb: { en: "Trades like a merchant, blesses like a guest.", ru: "Торгует как купец, благословляет как гостья." } },
    { id: "whiteout", family: "storm", acts: [3], weight: 3, harm: 5, art: "snow", name: { en: "Whiteout", ru: "Белая мгла" }, blurb: { en: "There is no yard. There is no road. There is the cage.", ru: "Нет двора. Нет дороги. Есть клетка огня." } },
    { id: "choir", family: "folk", acts: [3], weight: 2, harm: 4, ignore: { trust: -2, grain: -1 }, art: "person", name: { en: "Famine Choir", ru: "Голодный хор" }, blurb: { en: "Too many mouths for one bowl. Turning them away is loud.", ru: "Слишком много ртов на одну миску. Отказ слышно далеко." } },
    { id: "direwolves", family: "beast", acts: [3], weight: 2, harm: 5, ignore: { grain: -2 }, art: "wolf", name: { en: "Direwolves", ru: "Лютые волки" }, blurb: { en: "The small pack was a rehearsal.", ru: "Малая стая была репетицией." } },
    { id: "tax", family: "trade", acts: [3], weight: 2, harm: 3, ignore: { grain: -2 }, art: "cart", name: { en: "Ash Tax", ru: "Зольный сбор" }, blurb: { en: "They collect even from a closed door.", ru: "Собирают даже с закрытой двери." } },
    { id: "cough", family: "blight", acts: [3], weight: 2, harm: 5, art: "cart", name: { en: "Black Cough", ru: "Чёрный кашель" }, blurb: { en: "It wants the warm room. Do not invite it.", ru: "Ему нужна тёплая комната. Не зовите." } },
    { id: "star", family: "omen", acts: [2, 3], weight: 1, harm: 2, special: "star", art: "star", name: { en: "Falling Star", ru: "Падучая звезда" }, blurb: { en: "A gift, if someone greets it. A coal in the roof, if not.", ru: "Дар, если встретить. Уголь в крыше, если нет." } },
    { id: "toll", family: "folk", tags: ["trade"], acts: [], weight: 0, harm: 5, boss: true, ignore: { grain: -2, trust: -1 }, art: "cart", name: { en: "The Toll", ru: "Пошлина" }, blurb: { en: "Night six. The road sends a collector. Pay, host, or rob — but answer.", ru: "Шестая ночь. Дорога шлёт сборщика. Заплатите, примите или ограбьте — но ответьте." } },
    { id: "unfire", family: "omen", tags: ["storm"], acts: [], weight: 0, harm: 5, boss: true, special: "unfire", art: "fire", name: { en: "The Unfire", ru: "Неогонь" }, blurb: { en: "Night twelve. A cold that burns. If the hearth is already low, it surges.", ru: "Двенадцатая ночь. Холод, который жжёт. Если очаг и так низок — он вспыхивает злее." } },
  ];

  const FORKS = [
    { id: "high", name: { en: "High Road", ru: "Нагорье" }, text: { en: "Storms deal 1 less harm for the rest of the winter. Fewer carts find you.", ru: "Бури наносят на 1 меньше вреда до конца зимы. Телег будет меньше." } },
    { id: "village", name: { en: "Village Track", ru: "Деревенский след" }, text: { en: "More folk on the road. Welcome feeds +1 grain.", ru: "На дороге больше людей. «Впустить» кормит на +1 зерна." } },
    { id: "game", name: { en: "Game Trail", ru: "Звериный след" }, text: { en: "More beasts. Felling one yields +1 timber.", ru: "Больше зверей. Сваленный зверь даёт +1 древесины." } },
    { id: "shrine", name: { en: "Old Shrine", ru: "Старое святилище" }, text: { en: "Take +2 trust now. Nothing else changes.", ru: "+2 доверия сразу. Больше ничего не меняется." } },
    { id: "stores", name: { en: "Abandoned Stores", ru: "Брошенные склады" }, text: { en: "Take +3 grain and +2 timber now.", ru: "+3 зерна и +2 древесины сразу." } },
    { id: "bell", name: { en: "Bell Path", ru: "Тропа колокола" }, text: { en: "The first Welcome of folk each night gives +1 trust.", ru: "Первое «Впустить» людей за ночь даёт +1 доверия." } },
  ];

  const ACTS = [
    { max: 4, name: { en: "The Open Road", ru: "Открытая дорога" } },
    { max: 8, name: { en: "The White Mile", ru: "Белая верста" } },
    { max: 12, name: { en: "The Long Dark", ru: "Долгая тьма" } },
  ];

  function actOf(night) {
    if (night <= 4) return 1;
    if (night <= 8) return 2;
    return 3;
  }

  function actName(night, lang) {
    const a = ACTS[actOf(night) - 1];
    return a.name[lang] || a.name.en;
  }

  function byId(list, id) {
    return list.find((x) => x.id === id);
  }

  return {
    BALANCE,
    KITS,
    CARDS,
    BUILDINGS,
    VILLAGERS,
    FAMILIES,
    APPROACHES,
    FORKS,
    actOf,
    actName,
    approachById: (id) => byId(APPROACHES, id),
    forkById: (id) => byId(FORKS, id),
  };
});
