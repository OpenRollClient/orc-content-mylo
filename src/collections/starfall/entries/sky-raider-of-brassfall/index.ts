import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Sky Raider of Brassfall",
    es: "Saqueador del cielo de Salto de Latón",
    de: "Himmelsräuber von Messingfall",
    fr: "Pillard du ciel de Chute-de-Laiton",
    zh: "黄铜瀑的空中掠夺者",
    jp: "真鍮の滝の空賊",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. His sail bears a stolen constellation.",
    es: "Engranajes rotos atascan la cascada. Su vela lleva una constelación robada.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Des rouages brisés obstruent la cascade. Une constellation volée orne sa voile.",
    zh: "破碎的齿轮堵住了瀑布。他的帆上印着偷来的星座。",
    jp: "壊れた歯車が滝の流れをせき止める。帆には盗んだ星座が描かれている。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
