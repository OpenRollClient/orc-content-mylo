import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Sky Raider of Dawnscar",
    es: "Saqueador del cielo de Cicatriz del Alba",
    de: "Himmelsräuber von Morgennarbe",
    fr: "Pillard du ciel de Cicatrice du Jour",
    zh: "晓痕谷的空中掠夺者",
    jp: "暁の傷跡の空賊",
  },
  flavor: {
    en: "The crater still glows before sunrise. His sail bears a stolen constellation.",
    es: "El cráter aún brilla antes del amanecer. Su vela lleva una constelación robada.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Le cratère luit encore avant l’aube. Une constellation volée orne sa voile.",
    zh: "日出前，陨坑仍泛着微光。他的帆上印着偷来的星座。",
    jp: "日の出前には今も隕石孔が光る。帆には盗んだ星座が描かれている。",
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
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
