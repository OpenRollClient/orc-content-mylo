import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "068",
  name: {
    en: "Root Navigator of Waxbridge",
    es: "Guía de raíces de Puentecera",
    de: "Wurzellotse von Wachsbrück",
    fr: "Pilote des racines de Pont-de-Cire",
    zh: "蜡桥的引根师",
    jp: "蜜蝋橋の根の水先案内人",
  },
  flavor: {
    en: "The bees mend the bridge each night. He steers by tapping the oldest root.",
    es: "Las abejas reparan el puente cada noche. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Nachts flicken die Bienen die Brücke. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "Chaque nuit, les abeilles réparent le pont. Il indique le cap en tapotant la plus vieille racine.",
    zh: "每晚，蜜蜂都会修补桥面。他轻叩最老的树根，为城指路。",
    jp: "夜ごと蜜蜂が橋を繕う。最古の根を叩いて進路を伝える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: [],
  force: 2,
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
