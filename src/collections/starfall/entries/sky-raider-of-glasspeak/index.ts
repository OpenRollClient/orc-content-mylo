import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Sky Raider of Glasspeak",
    es: "Saqueador del cielo de Picocristal",
    de: "Himmelsräuber von Glasgipfel",
    fr: "Pillard du ciel de Pic-de-Verre",
    zh: "琉璃峰的空中掠夺者",
    jp: "硝子峰の空賊",
  },
  flavor: {
    en: "The summit was once a lens. His sail bears a stolen constellation.",
    es: "La cima fue una lente. Su vela lleva una constelación robada.",
    de: "Der Gipfel war einst eine Linse. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Le sommet était jadis une lentille. Une constellation volée orne sa voile.",
    zh: "山巅曾是一枚透镜。他的帆上印着偷来的星座。",
    jp: "山頂はかつて一枚のレンズだった。帆には盗んだ星座が描かれている。",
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
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
