import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Chain Rider of Cinder Junction",
    es: "Jinete de cadenas de Cruce Ceniza",
    de: "Kettenreiter von Aschenkreuz",
    fr: "Cavalier des chaînes de Croisée des Cendres",
    zh: "灰烬枢纽的链骑手",
    jp: "灰の分岐点の鎖乗り",
  },
  flavor: {
    en: "Three rails vanish into black snow. The safest seat swings between cars.",
    es: "Tres rieles se pierden en la nieve negra. El asiento más seguro cuelga entre vagones.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Der sicherste Sitz schwingt zwischen den Wagen.",
    fr: "Trois rails disparaissent sous la neige noire. Le siège le plus sûr se balance entre les wagons.",
    zh: "三条铁轨消失在黑雪中。最安全的座位悬在车厢之间。",
    jp: "三本のレールが黒い雪に消える。一番安全な席は車両の間で揺れる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
