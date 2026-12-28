import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "125",
  name: {
    en: "Green Binding of Thistlegate",
    es: "Lazo verde de Portacardos",
    de: "Grüner Bund von Disteltor",
    fr: "Lien vert de Porte-Chardon",
    zh: "蓟门的青藤之契",
    jp: "薊の門の緑の契り",
  },
  flavor: {
    en: "At dusk the gates fold like petals. Two trunks share a single vein.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Dos troncos comparten una sola vena.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Zwei Stämme teilen sich eine Ader.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Deux troncs partagent une seule veine.",
    zh: "暮色中，城门像花瓣一样合拢。两棵树共用一条脉络。",
    jp: "日暮れには門が花びらのように閉じる。二本の幹に一本の脈が通う。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
