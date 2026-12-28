import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Ash Mirage of Cinder Junction",
    es: "Espejismo de ceniza de Cruce Ceniza",
    de: "Aschenbild von Aschenkreuz",
    fr: "Mirage de cendre de Croisée des Cendres",
    zh: "灰烬枢纽的灰烬幻术",
    jp: "灰の分岐点の灰の蜃気楼",
  },
  flavor: {
    en: "Three rails vanish into black snow. Two trains share a single shadow.",
    es: "Tres rieles se pierden en la nieve negra. Dos trenes comparten una sombra.",
    de: "Drei Schienen verlieren sich im schwarzen Schnee. Zwei Züge teilen sich einen Schatten.",
    fr: "Trois rails disparaissent sous la neige noire. Deux trains partagent une seule ombre.",
    zh: "三条铁轨消失在黑雪中。两列火车共用一道影子。",
    jp: "三本のレールが黒い雪に消える。二本の列車に影は一つ。",
  },
  source: {
    collection: "emberline",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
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
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
