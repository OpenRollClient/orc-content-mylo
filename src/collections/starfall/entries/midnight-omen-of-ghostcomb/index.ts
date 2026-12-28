import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "139",
  name: {
    en: "Midnight Omen of Ghostcomb",
    es: "Presagio de medianoche de Cresta Fantasma",
    de: "Mitternachtsomen von Geisterkamm",
    fr: "Présage de minuit de Crête Fantôme",
    zh: "幽灵岭的午夜预兆",
    jp: "幻の尾根の真夜中の予兆",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. Three bells ring beneath the earth.",
    es: "El viento silba entre torres vacías. Tres campanas suenan bajo tierra.",
    de: "Der Wind pfeift durch leere Türme. Drei Glocken läuten unter der Erde.",
    fr: "Le vent siffle entre les tours désertes. Trois cloches sonnent sous terre.",
    zh: "风穿过一排空塔，发出长啸。地下响起三口钟的鸣声。",
    jp: "無人の塔の間で風がうなる。地の底で三つの鐘が鳴る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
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
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
