import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Whisper Thief of Rimegate",
    es: "Ladrón de susurros de Puerta de Escarcha",
    de: "Flüsterdieb von Reiftor",
    fr: "Voleur de murmures de Porte-Givre",
    zh: "霜关的窃语贼",
    jp: "霜ヶ関の囁き泥棒",
  },
  flavor: {
    en: "Frost seals the pass before sundown. He keeps the best secrets under his tongue.",
    es: "La escarcha sella el paso antes del ocaso. Guarda los mejores secretos bajo la lengua.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Le givre scelle le col avant le couchant. Il garde les meilleurs secrets sous la langue.",
    zh: "天未黑，霜已封关。他把最好的秘密藏在舌下。",
    jp: "日暮れを待たず、霜が峠を閉ざす。とびきりの秘密は舌の下に隠してある。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
