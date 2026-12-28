import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Sky Raider of Moonrift",
    es: "Saqueador del cielo de Grietaluna",
    de: "Himmelsräuber von Mondspalt",
    fr: "Pillard du ciel de Faille-Lune",
    zh: "月隙峡的空中掠夺者",
    jp: "月裂きの峡谷の空賊",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. His sail bears a stolen constellation.",
    es: "Media cúpula cuelga sobre el barranco. Su vela lleva una constelación robada.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Sein Segel trägt ein gestohlenes Sternbild.",
    fr: "Une demi-coupole surplombe le ravin. Une constellation volée orne sa voile.",
    zh: "半座穹顶悬在深谷上方。他的帆上印着偷来的星座。",
    jp: "谷の上に半壊した丸屋根が張り出す。帆には盗んだ星座が描かれている。",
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
