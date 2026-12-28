import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Sky Raider of Nightwell",
    es: "Saqueador del cielo de Pozonoche",
    de: "Himmelsräuber von Nachtbrunn",
    fr: "Pillard du ciel de Puits-de-Nuit",
    zh: "夜井的空中掠夺者",
    jp: "夜の井戸の空賊",
  },
  flavor: {
    en: "Stars shine in the well at noon. His sail bears a stolen constellation.",
    es: "Las estrellas brillan en el pozo a mediodía. Su vela lleva una constelación robada.",
    de: "Mittags leuchten Sterne im Brunnen. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "À midi, des étoiles brillent dans le puits. Une constellation volée orne sa voile.",
    zh: "正午，井中仍有星光。他的帆上印着偷来的星座。",
    jp: "真昼でも井戸の中に星が光る。帆には盗んだ星座が描かれている。",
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
