import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Whisper Thief of Crookspire",
    es: "Ladrón de susurros de Picotorcido",
    de: "Flüsterdieb von Krummspitz",
    fr: "Voleur de murmures de Pic-Courbe",
    zh: "曲峰塔的窃语贼",
    jp: "曲がり峰の囁き泥棒",
  },
  flavor: {
    en: "The tower leans in to listen. He keeps the best secrets under his tongue.",
    es: "La torre se inclina para escuchar. Guarda los mejores secretos bajo la lengua.",
    de: "Der Turm neigt sich, um zu lauschen. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "La tour se penche pour écouter. Il garde les meilleurs secrets sous la langue.",
    zh: "高塔侧身倾听。他把最好的秘密藏在舌下。",
    jp: "塔は耳を澄ませて身を傾ける。とびきりの秘密は舌の下に隠してある。",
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
