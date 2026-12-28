import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Sap Physician of Rosethorn",
    es: "Médica de la savia de Rosalzarza",
    de: "Baumsaftheilerin von Rosendorn",
    fr: "Guérisseuse à la sève de Roncefleur",
    zh: "蔷棘堡的树液医师",
    jp: "茨の砦の樹液の薬師",
  },
  flavor: {
    en: "The watchtower blooms in winter. Her patients have skin or bark.",
    es: "La atalaya florece en invierno. Sus pacientes tienen piel o corteza.",
    de: "Der Wachturm blüht im Winter. Sie behandelt Haut und Rinde.",
    fr: "La tour de guet fleurit en hiver. Elle soigne les peaux et les écorces.",
    zh: "望楼在严冬开花。她既医肌肤，也医树皮。",
    jp: "冬になると物見塔に花が咲く。人の肌も木の皮も彼女の手で癒える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
