import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Whisper Thief of Lastlight",
    es: "Ladrón de susurros de Luz Postrera",
    de: "Flüsterdieb von Spätlicht",
    fr: "Voleur de murmures de Clairsoir",
    zh: "余照台的窃语贼",
    jp: "残照台の囁き泥棒",
  },
  flavor: {
    en: "The last sun lingers on a single roof. He keeps the best secrets under his tongue.",
    es: "El último rayo se demora en un solo tejado. Guarda los mejores secretos bajo la lengua.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Il garde les meilleurs secrets sous la langue.",
    zh: "夕阳只留恋一处屋顶。他把最好的秘密藏在舌下。",
    jp: "夕日は一軒の屋根にだけ残る。とびきりの秘密は舌の下に隠してある。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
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
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
