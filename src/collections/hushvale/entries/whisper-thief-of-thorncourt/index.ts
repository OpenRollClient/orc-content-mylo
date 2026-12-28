import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "195",
  name: {
    en: "Whisper Thief of Thorncourt",
    es: "Ladrón de susurros de Patio de Zarzas",
    de: "Flüsterdieb von Dornhof",
    fr: "Voleur de murmures de Cour-des-Ronces",
    zh: "荆棘庭的窃语贼",
    jp: "茨の庭の囁き泥棒",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. He keeps the best secrets under his tongue.",
    es: "Los jueces multan a los zorzales cada amanecer. Guarda los mejores secretos bajo la lengua.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Il garde les meilleurs secrets sous la langue.",
    zh: "每天清晨，法官都给画眉鸟开罚单。他把最好的秘密藏在舌下。",
    jp: "毎朝、裁判官はツグミに罰金を科す。とびきりの秘密は舌の下に隠してある。",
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
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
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
  abilityFamilies: [
    "modify-force",
    "mill",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
