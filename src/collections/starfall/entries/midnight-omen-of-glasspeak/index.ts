import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Midnight Omen of Glasspeak",
    es: "Presagio de medianoche de Picocristal",
    de: "Mitternachtsomen von Glasgipfel",
    fr: "Présage de minuit de Pic-de-Verre",
    zh: "琉璃峰的午夜预兆",
    jp: "硝子峰の真夜中の予兆",
  },
  flavor: {
    en: "The summit was once a lens. Three bells ring beneath the earth.",
    es: "La cima fue una lente. Tres campanas suenan bajo tierra.",
    de: "Der Gipfel war einst eine Linse. Drei Glocken läuten unter der Erde.",
    fr: "Le sommet était jadis une lentille. Trois cloches sonnent sous terre.",
    zh: "山巅曾是一枚透镜。地下响起三口钟的鸣声。",
    jp: "山頂はかつて一枚のレンズだった。地の底で三つの鐘が鳴る。",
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
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
