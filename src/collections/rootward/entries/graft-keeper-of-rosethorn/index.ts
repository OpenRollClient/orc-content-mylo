import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Graft Keeper of Rosethorn",
    es: "Guardiana de injertos de Rosalzarza",
    de: "Hüterin der Pfropfreiser von Rosendorn",
    fr: "Gardienne des greffes de Roncefleur",
    zh: "蔷棘堡的护枝人",
    jp: "茨の砦の接ぎ穂の番人",
  },
  flavor: {
    en: "The watchtower blooms in winter. She carries the last twig of a lost grove.",
    es: "La atalaya florece en invierno. Custodia la última ramita de un bosque perdido.",
    de: "Der Wachturm blüht im Winter. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "La tour de guet fleurit en hiver. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "望楼在严冬开花。她随身带着故林仅存的一根嫩枝。",
    jp: "冬になると物見塔に花が咲く。失われた森の最後の小枝を携えている。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
