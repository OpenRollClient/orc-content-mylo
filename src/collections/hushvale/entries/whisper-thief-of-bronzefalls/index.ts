import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Whisper Thief of Bronzefalls",
    es: "Ladrón de susurros de Salto de Bronce",
    de: "Flüsterdieb von Bronzefall",
    fr: "Voleur de murmures de Saut de Bronze",
    zh: "鸣铜瀑的窃语贼",
    jp: "鳴金滝の囁き泥棒",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. He keeps the best secrets under his tongue.",
    es: "La cascada disimula cien canciones. Guarda los mejores secretos bajo la lengua.",
    de: "Der Wasserfall übertönt hundert Lieder. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "La cascade couvre cent chansons. Il garde les meilleurs secrets sous la langue.",
    zh: "瀑声掩住百首歌。他把最好的秘密藏在舌下。",
    jp: "滝音が百の歌をかき消す。とびきりの秘密は舌の下に隠してある。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
