import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Sky Raider of Cinderwatch",
    es: "Saqueador del cielo de Vigía Gris",
    de: "Himmelsräuber von Aschenwacht",
    fr: "Pillard du ciel de Guet-de-Cendre",
    zh: "烬望台的空中掠夺者",
    jp: "灰の見張り台の空賊",
  },
  flavor: {
    en: "Ash fills the old telescope. His sail bears a stolen constellation.",
    es: "La ceniza llena el viejo telescopio. Su vela lleva una constelación robada.",
    de: "Das alte Fernrohr ist voller Asche. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Le vieux télescope est plein de cendres. Une constellation volée orne sa voile.",
    zh: "旧望远镜里积满了灰烬。他的帆上印着偷来的星座。",
    jp: "古い望遠鏡には灰が詰まっている。帆には盗んだ星座が描かれている。",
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
  cost: 2,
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
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
