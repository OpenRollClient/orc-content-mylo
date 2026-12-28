import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "091",
  name: {
    en: "Ash Mirage of Redspan",
    es: "Espejismo de ceniza de Puente Rojo",
    de: "Aschenbild von Rotbrück",
    fr: "Mirage de cendre de Pont-Rouge",
    zh: "赤桥的灰烬幻术",
    jp: "赤橋の灰の蜃気楼",
  },
  flavor: {
    en: "Lava flows beneath the sleepers. Two trains share a single shadow.",
    es: "La lava fluye bajo los durmientes. Dos trenes comparten una sombra.",
    de: "Unter den Schwellen fließt Lava. Zwei Züge teilen sich einen Schatten.",
    fr: "La lave coule sous les traverses. Deux trains partagent une seule ombre.",
    zh: "岩浆在枕木下流淌。两列火车共用一道影子。",
    jp: "枕木の下を溶岩が流れる。二本の列車に影は一つ。",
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
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
