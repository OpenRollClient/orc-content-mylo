import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Crater Leap of Coppercut",
    es: "Salto del cráter de Tajo Cobre",
    de: "Kratersprung von Kupferklamm",
    fr: "Saut du cratère de Faille de Cuivre",
    zh: "铜峡的越火口术",
    jp: "銅の峡谷の火口越え",
  },
  flavor: {
    en: "Whistles echo for miles. For one heartbeat, the wheels fly.",
    es: "Los silbatos resuenan a kilómetros. Por un instante, las ruedas vuelan.",
    de: "Die Pfiffe hallen kilometerweit. Einen Herzschlag lang fliegen die Räder.",
    fr: "Les sifflets résonnent à des kilomètres. Le temps d’un battement, les roues volent.",
    zh: "汽笛声回荡数里。一瞬间，车轮腾空而起。",
    jp: "汽笛がはるか遠くまで響く。心臓が一度打つ間、車輪は空を飛ぶ。",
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
          restrictedKindFlags: ["Ally"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
