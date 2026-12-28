import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Sap Physician of Bellpear",
    es: "Médica de la savia de Peraclara",
    de: "Baumsaftheilerin von Glockenbirn",
    fr: "Guérisseuse à la sève de Bellepoire",
    zh: "铃梨镇的树液医师",
    jp: "鐘梨の里の樹液の薬師",
  },
  flavor: {
    en: "The pears chime at every step. Her patients have skin or bark.",
    es: "Las peras repican a cada paso. Sus pacientes tienen piel o corteza.",
    de: "Bei jedem Schritt läuten die Birnen. Sie behandelt Haut und Rinde.",
    fr: "À chaque pas, les poires tintent. Elle soigne les peaux et les écorces.",
    zh: "城每走一步，梨子便叮当作响。她既医肌肤，也医树皮。",
    jp: "都が歩くたびに梨が鳴る。人の肌も木の皮も彼女の手で癒える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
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
