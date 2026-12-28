import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Tuning Blade of Blackreed",
    es: "Hoja de diapasón de Junconegro",
    de: "Stimmgabelklinge von Schwarzried",
    fr: "Lame-diapason de Roseau-Noir",
    zh: "墨苇滩的音叉刃",
    jp: "黒葦原の音叉刀",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. The twin points sing a note apart.",
    es: "El viento aún toca las flautas prohibidas. Las dos puntas cantan con un tono de diferencia.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Le vent joue encore des flûtes interdites. Les deux pointes chantent à un ton d’écart.",
    zh: "风还在吹那些被禁的笛子。两枚刃尖的鸣声相差一个全音。",
    jp: "風は今も禁じられた笛を吹く。二つの切っ先が全音違いで鳴る。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "weapon-attachment"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
