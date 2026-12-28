import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Crater Leap of Thunder Depot",
    es: "Salto del cráter de Patio Trueno",
    de: "Kratersprung von Donnerhof",
    fr: "Saut du cratère de Gare-Tonnerre",
    zh: "雷鸣车场的越火口术",
    jp: "雷鳴車庫の火口越え",
  },
  flavor: {
    en: "Rumbling begins long before the first train. For one heartbeat, the wheels fly.",
    es: "El estruendo se adelanta al primer tren. Por un instante, las ruedas vuelan.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Einen Herzschlag lang fliegen die Räder.",
    fr: "Le grondement précède de loin le premier train. Le temps d’un battement, les roues volent.",
    zh: "头班车未到，轰鸣早已响起。一瞬间，车轮腾空而起。",
    jp: "始発のはるか前から地鳴りがする。心臓が一度打つ間、車輪は空を飛ぶ。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
