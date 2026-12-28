import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Root Navigator of Bellpear",
    es: "Guía de raíces de Peraclara",
    de: "Wurzellotse von Glockenbirn",
    fr: "Pilote des racines de Bellepoire",
    zh: "铃梨镇的引根师",
    jp: "鐘梨の里の根の水先案内人",
  },
  flavor: {
    en: "The pears chime at every step. He steers by tapping the oldest root.",
    es: "Las peras repican a cada paso. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Bei jedem Schritt läuten die Birnen. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "À chaque pas, les poires tintent. Il indique le cap en tapotant la plus vieille racine.",
    zh: "城每走一步，梨子便叮当作响。他轻叩最老的树根，为城指路。",
    jp: "都が歩くたびに梨が鳴る。最古の根を叩いて進路を伝える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
