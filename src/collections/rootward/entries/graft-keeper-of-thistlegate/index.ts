import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "117",
  name: {
    en: "Graft Keeper of Thistlegate",
    es: "Guardiana de injertos de Portacardos",
    de: "Hüterin der Pfropfreiser von Disteltor",
    fr: "Gardienne des greffes de Porte-Chardon",
    zh: "蓟门的护枝人",
    jp: "薊の門の接ぎ穂の番人",
  },
  flavor: {
    en: "At dusk the gates fold like petals. She carries the last twig of a lost grove.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Custodia la última ramita de un bosque perdido.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "暮色中，城门像花瓣一样合拢。她随身带着故林仅存的一根嫩枝。",
    jp: "日暮れには門が花びらのように閉じる。失われた森の最後の小枝を携えている。",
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
  cost: 4,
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
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
