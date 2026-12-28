import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "085",
  name: {
    en: "Graft Keeper of Redbark",
    es: "Guardiana de injertos de Cortezaroja",
    de: "Hüterin der Pfropfreiser von Rotrinde",
    fr: "Gardienne des greffes de Rouge-Écorce",
    zh: "赤皮村的护枝人",
    jp: "赤樹の村の接ぎ穂の番人",
  },
  flavor: {
    en: "The infirmary smells of hot resin. She carries the last twig of a lost grove.",
    es: "La enfermería huele a resina caliente. Custodia la última ramita de un bosque perdido.",
    de: "Die Krankenstube duftet nach warmem Harz. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "L’infirmerie sent la résine chaude. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "医舍里弥漫着热树脂的清香。她随身带着故林仅存的一根嫩枝。",
    jp: "療養所には温めた樹脂の香りが漂う。失われた森の最後の小枝を携えている。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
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
