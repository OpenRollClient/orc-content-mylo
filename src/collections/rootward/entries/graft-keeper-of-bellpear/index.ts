import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Graft Keeper of Bellpear",
    es: "Guardiana de injertos de Peraclara",
    de: "Hüterin der Pfropfreiser von Glockenbirn",
    fr: "Gardienne des greffes de Bellepoire",
    zh: "铃梨镇的护枝人",
    jp: "鐘梨の里の接ぎ穂の番人",
  },
  flavor: {
    en: "The pears chime at every step. She carries the last twig of a lost grove.",
    es: "Las peras repican a cada paso. Custodia la última ramita de un bosque perdido.",
    de: "Bei jedem Schritt läuten die Birnen. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "À chaque pas, les poires tintent. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "城每走一步，梨子便叮当作响。她随身带着故林仅存的一根嫩枝。",
    jp: "都が歩くたびに梨が鳴る。失われた森の最後の小枝を携えている。",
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
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
