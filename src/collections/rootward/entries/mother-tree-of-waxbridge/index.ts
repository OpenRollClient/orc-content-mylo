import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Mother Tree of Waxbridge",
    es: "Árbol madre de Puentecera",
    de: "Mutterbaum von Wachsbrück",
    fr: "Arbre-mère de Pont-de-Cire",
    zh: "蜡桥的母树",
    jp: "蜜蝋橋の母なる樹",
  },
  flavor: {
    en: "The bees mend the bridge each night. The city follows its eldest root.",
    es: "Las abejas reparan el puente cada noche. La ciudad sigue a su raíz más antigua.",
    de: "Nachts flicken die Bienen die Brücke. Die Stadt folgt seiner ältesten Wurzel.",
    fr: "Chaque nuit, les abeilles réparent le pont. La cité suit sa plus vieille racine.",
    zh: "每晚，蜜蜂都会修补桥面。整座城跟随它最古老的根前行。",
    jp: "夜ごと蜜蜂が橋を繕う。都はその最古の根を追って歩く。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
