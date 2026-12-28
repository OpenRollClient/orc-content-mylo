import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Stolen Refrain of Blackreed",
    es: "Estribillo robado de Junconegro",
    de: "Gestohlener Kehrreim von Schwarzried",
    fr: "Refrain volé de Roseau-Noir",
    zh: "墨苇滩的失窃副歌",
    jp: "黒葦原の盗まれた旋律",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. A stranger’s lips know the missing verse.",
    es: "El viento aún toca las flautas prohibidas. Unos labios ajenos conocen el verso perdido.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Le vent joue encore des flûtes interdites. Des lèvres inconnues connaissent le vers perdu.",
    zh: "风还在吹那些被禁的笛子。陌生人的双唇记得那句失落的歌词。",
    jp: "風は今も禁じられた笛を吹く。見知らぬ人の唇が、消えた一節を覚えている。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
