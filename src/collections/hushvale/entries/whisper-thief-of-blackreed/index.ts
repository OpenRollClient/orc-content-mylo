import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Whisper Thief of Blackreed",
    es: "Ladrón de susurros de Junconegro",
    de: "Flüsterdieb von Schwarzried",
    fr: "Voleur de murmures de Roseau-Noir",
    zh: "墨苇滩的窃语贼",
    jp: "黒葦原の囁き泥棒",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. He keeps the best secrets under his tongue.",
    es: "El viento aún toca las flautas prohibidas. Guarda los mejores secretos bajo la lengua.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Le vent joue encore des flûtes interdites. Il garde les meilleurs secrets sous la langue.",
    zh: "风还在吹那些被禁的笛子。他把最好的秘密藏在舌下。",
    jp: "風は今も禁じられた笛を吹く。とびきりの秘密は舌の下に隠してある。",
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
          restrictedKindFlags: ["Weapon"],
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
