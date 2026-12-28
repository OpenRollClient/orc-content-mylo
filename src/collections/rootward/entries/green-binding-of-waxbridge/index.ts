import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "077",
  name: {
    en: "Green Binding of Waxbridge",
    es: "Lazo verde de Puentecera",
    de: "Grüner Bund von Wachsbrück",
    fr: "Lien vert de Pont-de-Cire",
    zh: "蜡桥的青藤之契",
    jp: "蜜蝋橋の緑の契り",
  },
  flavor: {
    en: "The bees mend the bridge each night. Two trunks share a single vein.",
    es: "Las abejas reparan el puente cada noche. Dos troncos comparten una sola vena.",
    de: "Nachts flicken die Bienen die Brücke. Zwei Stämme teilen sich eine Ader.",
    fr: "Chaque nuit, les abeilles réparent le pont. Deux troncs partagent une seule veine.",
    zh: "每晚，蜜蜂都会修补桥面。两棵树共用一条脉络。",
    jp: "夜ごと蜜蜂が橋を繕う。二本の幹に一本の脈が通う。",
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
          restrictedKindFlags: ["Totem"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
