import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Sap Physician of Hazelcross",
    es: "Médica de la savia de Cruceavellano",
    de: "Baumsaftheilerin von Haselkreuz",
    fr: "Guérisseuse à la sève de Croix-Noisette",
    zh: "榛木关的树液医师",
    jp: "榛の辻の樹液の薬師",
  },
  flavor: {
    en: "Two roads cross on a living branch. Her patients have skin or bark.",
    es: "Dos caminos se cruzan en una rama viva. Sus pacientes tienen piel o corteza.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Sie behandelt Haut und Rinde.",
    fr: "Deux chemins se croisent sur une branche vivante. Elle soigne les peaux et les écorces.",
    zh: "两条路在活树枝上交会。她既医肌肤，也医树皮。",
    jp: "生きた枝の上で二つの道が交わる。人の肌も木の皮も彼女の手で癒える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
