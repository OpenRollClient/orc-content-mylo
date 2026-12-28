import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Steam Shroud of Coppercut",
    es: "Manto de vapor de Tajo Cobre",
    de: "Dampfmantel von Kupferklamm",
    fr: "Chape de vapeur de Faille de Cuivre",
    zh: "铜峡的蒸汽帷幕",
    jp: "銅の峡谷の蒸気の帳",
  },
  flavor: {
    en: "Whistles echo for miles. White clouds swallow the lanterns.",
    es: "Los silbatos resuenan a kilómetros. Nubes blancas devoran los faroles.",
    de: "Die Pfiffe hallen kilometerweit. Weiße Wolken verschlucken die Laternen.",
    fr: "Les sifflets résonnent à des kilomètres. Des nuages blancs avalent les lanternes.",
    zh: "汽笛声回荡数里。白云吞没了灯火。",
    jp: "汽笛がはるか遠くまで響く。白い雲が灯をのみ込む。",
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
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
