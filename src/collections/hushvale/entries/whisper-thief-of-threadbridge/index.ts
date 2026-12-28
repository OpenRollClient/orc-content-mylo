import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "211",
  name: {
    en: "Whisper Thief of Threadbridge",
    es: "Ladrón de susurros de Puente de Hilo",
    de: "Flüsterdieb von Fadenbrück",
    fr: "Voleur de murmures de Pont-de-Fil",
    zh: "一丝桥的窃语贼",
    jp: "糸橋の囁き泥棒",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. He keeps the best secrets under his tongue.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Guarda los mejores secretos bajo la lengua.",
    de: "Über dem Nebelabgrund summen die Seile. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Il garde les meilleurs secrets sous la langue.",
    zh: "绳索在万丈雾海上嗡鸣。他把最好的秘密藏在舌下。",
    jp: "深い霧の谷に吊り縄の唸りが響く。とびきりの秘密は舌の下に隠してある。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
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
  abilityFamilies: ["modify-force", "mill", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
