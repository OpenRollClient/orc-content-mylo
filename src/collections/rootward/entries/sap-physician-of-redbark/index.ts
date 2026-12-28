import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Sap Physician of Redbark",
    es: "Médica de la savia de Cortezaroja",
    de: "Baumsaftheilerin von Rotrinde",
    fr: "Guérisseuse à la sève de Rouge-Écorce",
    zh: "赤皮村的树液医师",
    jp: "赤樹の村の樹液の薬師",
  },
  flavor: {
    en: "The infirmary smells of hot resin. Her patients have skin or bark.",
    es: "La enfermería huele a resina caliente. Sus pacientes tienen piel o corteza.",
    de: "Die Krankenstube duftet nach warmem Harz. Sie behandelt Haut und Rinde.",
    fr: "L’infirmerie sent la résine chaude. Elle soigne les peaux et les écorces.",
    zh: "医舍里弥漫着热树脂的清香。她既医肌肤，也医树皮。",
    jp: "療養所には温めた樹脂の香りが漂う。人の肌も木の皮も彼女の手で癒える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
