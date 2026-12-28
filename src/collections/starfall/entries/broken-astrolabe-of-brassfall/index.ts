import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Broken Astrolabe of Brassfall",
    es: "Astrolabio roto de Salto de Latón",
    de: "Zerbrochenes Astrolabium von Messingfall",
    fr: "Astrolabe brisé de Chute-de-Laiton",
    zh: "黄铜瀑的破碎星盘",
    jp: "真鍮の滝の壊れた星盤",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. One ring still turns by itself.",
    es: "Engranajes rotos atascan la cascada. Un anillo todavía gira solo.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Ein Ring dreht sich noch von selbst.",
    fr: "Des rouages brisés obstruent la cascade. Un anneau tourne encore tout seul.",
    zh: "破碎的齿轮堵住了瀑布。仍有一圈铜环自行转动。",
    jp: "壊れた歯車が滝の流れをせき止める。一つの環だけが今もひとりでに回る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
