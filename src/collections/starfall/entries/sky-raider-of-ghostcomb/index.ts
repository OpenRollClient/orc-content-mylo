import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "131",
  name: {
    en: "Sky Raider of Ghostcomb",
    es: "Saqueador del cielo de Cresta Fantasma",
    de: "Himmelsräuber von Geisterkamm",
    fr: "Pillard du ciel de Crête Fantôme",
    zh: "幽灵岭的空中掠夺者",
    jp: "幻の尾根の空賊",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. His sail bears a stolen constellation.",
    es: "El viento silba entre torres vacías. Su vela lleva una constelación robada.",
    de: "Der Wind pfeift durch leere Türme. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Le vent siffle entre les tours désertes. Une constellation volée orne sa voile.",
    zh: "风穿过一排空塔，发出长啸。他的帆上印着偷来的星座。",
    jp: "無人の塔の間で風がうなる。帆には盗んだ星座が描かれている。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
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
        {
          kind: "mill-opponent",
          amount: 1,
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
