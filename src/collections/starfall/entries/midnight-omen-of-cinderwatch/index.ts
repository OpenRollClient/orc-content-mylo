import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Midnight Omen of Cinderwatch",
    es: "Presagio de medianoche de Vigía Gris",
    de: "Mitternachtsomen von Aschenwacht",
    fr: "Présage de minuit de Guet-de-Cendre",
    zh: "烬望台的午夜预兆",
    jp: "灰の見張り台の真夜中の予兆",
  },
  flavor: {
    en: "Ash fills the old telescope. Three bells ring beneath the earth.",
    es: "La ceniza llena el viejo telescopio. Tres campanas suenan bajo tierra.",
    de: "Das alte Fernrohr ist voller Asche. Drei Glocken läuten unter der Erde.",
    fr: "Le vieux télescope est plein de cendres. Trois cloches sonnent sous terre.",
    zh: "旧望远镜里积满了灰烬。地下响起三口钟的鸣声。",
    jp: "古い望遠鏡には灰が詰まっている。地の底で三つの鐘が鳴る。",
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
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
