import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Iron Lullaby of Cinder Junction",
    es: "Arrullo de hierro de Cruce Ceniza",
    de: "Eisernes Wiegenlied von Aschenkreuz",
    fr: "Berceuse de fer de Croisée des Cendres",
    zh: "灰烬枢纽的铁之摇篮曲",
    jp: "灰の分岐点の鉄の子守歌",
  },
  flavor: {
    en: "Three rails vanish into black snow. Even the rivets fall silent.",
    es: "Tres rieles se pierden en la nieve negra. Hasta los remaches callan.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Selbst die Nieten verstummen.",
    fr: "Trois rails disparaissent sous la neige noire. Même les rivets se taisent.",
    zh: "三条铁轨消失在黑雪中。连铆钉也安静下来。",
    jp: "三本のレールが黒い雪に消える。リベットさえも静まる。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
