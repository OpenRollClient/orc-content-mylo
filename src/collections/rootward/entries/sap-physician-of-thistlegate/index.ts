import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "114",
  name: {
    en: "Sap Physician of Thistlegate",
    es: "Médica de la savia de Portacardos",
    de: "Baumsaftheilerin von Disteltor",
    fr: "Guérisseuse à la sève de Porte-Chardon",
    zh: "蓟门的树液医师",
    jp: "薊の門の樹液の薬師",
  },
  flavor: {
    en: "At dusk the gates fold like petals. Her patients have skin or bark.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Sus pacientes tienen piel o corteza.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Sie behandelt Haut und Rinde.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Elle soigne les peaux et les écorces.",
    zh: "暮色中，城门像花瓣一样合拢。她既医肌肤，也医树皮。",
    jp: "日暮れには門が花びらのように閉じる。人の肌も木の皮も彼女の手で癒える。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
