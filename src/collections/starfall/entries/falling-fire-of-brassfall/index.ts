import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Falling Fire of Brassfall",
    es: "Fuego descendente de Salto de Latón",
    de: "Fallendes Feuer von Messingfall",
    fr: "Pluie de feu de Chute-de-Laiton",
    zh: "黄铜瀑的坠火",
    jp: "真鍮の滝の降り注ぐ火",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. The snow hisses under a copper sky.",
    es: "Engranajes rotos atascan la cascada. La nieve sisea bajo un cielo cobrizo.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Des rouages brisés obstruent la cascade. La neige grésille sous un ciel cuivré.",
    zh: "破碎的齿轮堵住了瀑布。铜色的天空下，积雪嘶嘶作响。",
    jp: "壊れた歯車が滝の流れをせき止める。銅色の空の下で雪が音を立てて溶ける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 4,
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
          amount: 5,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
