import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "053",
  name: {
    en: "Graft Keeper of Hazelcross",
    es: "Guardiana de injertos de Cruceavellano",
    de: "Hüterin der Pfropfreiser von Haselkreuz",
    fr: "Gardienne des greffes de Croix-Noisette",
    zh: "榛木关的护枝人",
    jp: "榛の辻の接ぎ穂の番人",
  },
  flavor: {
    en: "Two roads cross on a living branch. She carries the last twig of a lost grove.",
    es: "Dos caminos se cruzan en una rama viva. Custodia la última ramita de un bosque perdido.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "Deux chemins se croisent sur une branche vivante. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "两条路在活树枝上交会。她随身带着故林仅存的一根嫩枝。",
    jp: "生きた枝の上で二つの道が交わる。失われた森の最後の小枝を携えている。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
