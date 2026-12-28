import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Sky Raider of Vesper Quay",
    es: "Saqueador del cielo de Muelle Vespertino",
    de: "Himmelsräuber von Abendkai",
    fr: "Pillard du ciel de Quai du Soir",
    zh: "暮光码头的空中掠夺者",
    jp: "夕暮れの埠頭の空賊",
  },
  flavor: {
    en: "The last ships dock above the clouds. His sail bears a stolen constellation.",
    es: "Las últimas naves atracan sobre las nubes. Su vela lleva una constelación robada.",
    de: "Die letzten Schiffe legen über den Wolken an. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Les derniers navires accostent au-dessus des nuages. Une constellation volée orne sa voile.",
    zh: "末班船停靠在云层之上。他的帆上印着偷来的星座。",
    jp: "最終便は雲の上に着く。帆には盗んだ星座が描かれている。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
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
  abilityFamilies: ["modify-force", "attack-or-block", "damage-or-reflection"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
