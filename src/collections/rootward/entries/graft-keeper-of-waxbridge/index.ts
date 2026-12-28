import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Graft Keeper of Waxbridge",
    es: "Guardiana de injertos de Puentecera",
    de: "Hüterin der Pfropfreiser von Wachsbrück",
    fr: "Gardienne des greffes de Pont-de-Cire",
    zh: "蜡桥的护枝人",
    jp: "蜜蝋橋の接ぎ穂の番人",
  },
  flavor: {
    en: "The bees mend the bridge each night. She carries the last twig of a lost grove.",
    es: "Las abejas reparan el puente cada noche. Custodia la última ramita de un bosque perdido.",
    de: "Nachts flicken die Bienen die Brücke. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "Chaque nuit, les abeilles réparent le pont. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "每晚，蜜蜂都会修补桥面。她随身带着故林仅存的一根嫩枝。",
    jp: "夜ごと蜜蜂が橋を繕う。失われた森の最後の小枝を携えている。",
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
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
