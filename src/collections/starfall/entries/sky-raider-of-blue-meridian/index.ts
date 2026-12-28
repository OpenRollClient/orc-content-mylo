import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Sky Raider of Blue Meridian",
    es: "Saqueador del cielo de Meridiano Azul",
    de: "Himmelsräuber von Blaumeridian",
    fr: "Pillard du ciel de Méridien Bleu",
    zh: "蓝子午线的空中掠夺者",
    jp: "青の子午線の空賊",
  },
  flavor: {
    en: "A cobalt line divides the ruins. His sail bears a stolen constellation.",
    es: "Una línea de cobalto divide las ruinas. Su vela lleva una constelación robada.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Un trait bleu cobalt divise les ruines. Une constellation volée orne sa voile.",
    zh: "一道钴蓝色的线横贯废墟。他的帆上印着偷来的星座。",
    jp: "瑠璃色の線が廃墟を二分する。帆には盗んだ星座が描かれている。",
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
  cost: 1,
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
  ],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
