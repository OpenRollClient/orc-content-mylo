import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Sap Physician of Waxbridge",
    es: "Médica de la savia de Puentecera",
    de: "Baumsaftheilerin von Wachsbrück",
    fr: "Guérisseuse à la sève de Pont-de-Cire",
    zh: "蜡桥的树液医师",
    jp: "蜜蝋橋の樹液の薬師",
  },
  flavor: {
    en: "The bees mend the bridge each night. Her patients have skin or bark.",
    es: "Las abejas reparan el puente cada noche. Sus pacientes tienen piel o corteza.",
    de: "Nachts flicken die Bienen die Brücke. Sie behandelt Haut und Rinde.",
    fr: "Chaque nuit, les abeilles réparent le pont. Elle soigne les peaux et les écorces.",
    zh: "每晚，蜜蜂都会修补桥面。她既医肌肤，也医树皮。",
    jp: "夜ごと蜜蜂が橋を繕う。人の肌も木の皮も彼女の手で癒える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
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
