import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Whisper Thief of Ravenseam",
    es: "Ladrón de susurros de Costura del Cuervo",
    de: "Flüsterdieb von Rabensaum",
    fr: "Voleur de murmures de Fil-de-Corbeau",
    zh: "鸦羽坊的窃语贼",
    jp: "烏縫町の囁き泥棒",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. He keeps the best secrets under his tongue.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Guarda los mejores secretos bajo la lengua.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Il garde les meilleurs secrets sous la langue.",
    zh: "裁缝把曲调缝进大衣的里子。他把最好的秘密藏在舌下。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。とびきりの秘密は舌の下に隠してある。",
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
          restrictedKindFlags: ["Talisman"],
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
