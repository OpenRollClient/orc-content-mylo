import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Whisper Thief of Mirrordeep",
    es: "Ladrón de susurros de Lagunahonda",
    de: "Flüsterdieb von Spiegelgrund",
    fr: "Voleur de murmures de Lac-Miroir",
    zh: "镜底潭的窃语贼",
    jp: "鏡ヶ淵の囁き泥棒",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. He keeps the best secrets under his tongue.",
    es: "El lago aún refleja el antiguo campanario. Guarda los mejores secretos bajo la lengua.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Le lac reflète encore l’ancien clocher. Il garde les meilleurs secrets sous la langue.",
    zh: "湖里还映着旧钟楼。他把最好的秘密藏在舌下。",
    jp: "湖には今も昔の鐘楼が映る。とびきりの秘密は舌の下に隠してある。",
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
