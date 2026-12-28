import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "084",
  name: {
    en: "Root Navigator of Redbark",
    es: "Guía de raíces de Cortezaroja",
    de: "Wurzellotse von Rotrinde",
    fr: "Pilote des racines de Rouge-Écorce",
    zh: "赤皮村的引根师",
    jp: "赤樹の村の根の水先案内人",
  },
  flavor: {
    en: "The infirmary smells of hot resin. He steers by tapping the oldest root.",
    es: "La enfermería huele a resina caliente. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Die Krankenstube duftet nach warmem Harz. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "L’infirmerie sent la résine chaude. Il indique le cap en tapotant la plus vieille racine.",
    zh: "医舍里弥漫着热树脂的清香。他轻叩最老的树根，为城指路。",
    jp: "療養所には温めた樹脂の香りが漂う。最古の根を叩いて進路を伝える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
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
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
