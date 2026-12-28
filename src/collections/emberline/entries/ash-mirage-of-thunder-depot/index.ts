import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Ash Mirage of Thunder Depot",
    es: "Espejismo de ceniza de Patio Trueno",
    de: "Aschenbild von Donnerhof",
    fr: "Mirage de cendre de Gare-Tonnerre",
    zh: "雷鸣车场的灰烬幻术",
    jp: "雷鳴車庫の灰の蜃気楼",
  },
  flavor: {
    en: "Rumbling begins long before the first train. Two trains share a single shadow.",
    es: "El estruendo se adelanta al primer tren. Dos trenes comparten una sombra.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Zwei Züge teilen sich einen Schatten.",
    fr: "Le grondement précède de loin le premier train. Deux trains partagent une seule ombre.",
    zh: "头班车未到，轰鸣早已响起。两列火车共用一道影子。",
    jp: "始発のはるか前から地鳴りがする。二本の列車に影は一つ。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
