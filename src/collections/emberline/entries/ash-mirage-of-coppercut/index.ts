import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Ash Mirage of Coppercut",
    es: "Espejismo de ceniza de Tajo Cobre",
    de: "Aschenbild von Kupferklamm",
    fr: "Mirage de cendre de Faille de Cuivre",
    zh: "铜峡的灰烬幻术",
    jp: "銅の峡谷の灰の蜃気楼",
  },
  flavor: {
    en: "Whistles echo for miles. Two trains share a single shadow.",
    es: "Los silbatos resuenan a kilómetros. Dos trenes comparten una sombra.",
    de: "Die Pfiffe hallen kilometerweit. Zwei Züge teilen sich einen Schatten.",
    fr: "Les sifflets résonnent à des kilomètres. Deux trains partagent une seule ombre.",
    zh: "汽笛声回荡数里。两列火车共用一道影子。",
    jp: "汽笛がはるか遠くまで響く。二本の列車に影は一つ。",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
