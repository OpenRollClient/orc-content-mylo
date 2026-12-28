import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Steam Shroud of Thunder Depot",
    es: "Manto de vapor de Patio Trueno",
    de: "Dampfmantel von Donnerhof",
    fr: "Chape de vapeur de Gare-Tonnerre",
    zh: "雷鸣车场的蒸汽帷幕",
    jp: "雷鳴車庫の蒸気の帳",
  },
  flavor: {
    en: "Rumbling begins long before the first train. White clouds swallow the lanterns.",
    es: "El estruendo se adelanta al primer tren. Nubes blancas devoran los faroles.",
    de: "Lange vor dem ersten Zug beginnt das Grollen. Weiße Wolken verschlucken die Laternen.",
    fr: "Le grondement précède de loin le premier train. Des nuages blancs avalent les lanternes.",
    zh: "头班车未到，轰鸣早已响起。白云吞没了灯火。",
    jp: "始発のはるか前から地鳴りがする。白い雲が灯をのみ込む。",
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
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
