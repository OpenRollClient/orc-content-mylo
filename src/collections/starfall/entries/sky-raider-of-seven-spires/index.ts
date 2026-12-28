import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Sky Raider of Seven Spires",
    es: "Saqueador del cielo de Siete Agujas",
    de: "Himmelsräuber von Siebenspitz",
    fr: "Pillard du ciel de Sept-Flèches",
    zh: "七尖塔的空中掠夺者",
    jp: "七つの尖塔の空賊",
  },
  flavor: {
    en: "Only six shadows cross the plaza. His sail bears a stolen constellation.",
    es: "Solo seis sombras cruzan la plaza. Su vela lleva una constelación robada.",
    de: "Nur sechs Schatten wandern über den Platz. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Six ombres seulement traversent la place. Une constellation volée orne sa voile.",
    zh: "广场上只掠过六道影子。他的帆上印着偷来的星座。",
    jp: "広場を横切る影は六つしかない。帆には盗んだ星座が描かれている。",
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
  abilityFamilies: ["modify-force", "attack-or-block", "damage-or-reflection"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
